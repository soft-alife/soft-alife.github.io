// 콘텐츠 컬렉션의 한국어/영어 병행 파일 처리 유틸.
//
// 규칙: 한국어 원본 "YYYY-MM-DD-slug.md" 옆에 영어 번역본 "YYYY-MM-DD-slug.en.md"를
// 같은 폴더에 두면, 영어 페이지(/en/...)는 번역본을 우선 표시하고
// 번역본이 없는 글은 한국어 원본을 그대로 보여준다.
// URL 슬러그는 언어와 무관하게 항상 한국어 원본 기준(".en" 제외)이다.

type HasId = { id: string };

/** 영어 번역본 파일인지 (…​.en.md / …​.en.mdx) */
export function isEnglishEntry(id: string): boolean {
  return /\.en\.(md|mdx)$/.test(id);
}

/** 번역본 id를 한국어 원본 id로 변환 ("a.en.md" -> "a.md") */
export function baseId(id: string): string {
  return id.replace(/\.en\.(md|mdx)$/, ".$1");
}

/** URL 슬러그: 확장자와 ".en"을 뗀 값 */
export function slugOf(id: string): string {
  return baseId(id).replace(/\.(md|mdx)$/, "");
}

/**
 * 언어에 맞는 항목 목록을 돌려준다.
 * - ko: 한국어 원본만 (영어 번역본 제외)
 * - en: 한국어 원본 순서를 유지하되, 번역본이 있으면 번역본으로 교체
 */
export function pickByLang<T extends HasId>(entries: T[], lang: "ko" | "en"): T[] {
  const base = entries.filter((e) => !isEnglishEntry(e.id));
  if (lang !== "en") return base;
  const enMap = new Map(
    entries.filter((e) => isEnglishEntry(e.id)).map((e) => [baseId(e.id), e]),
  );
  return base.map((e) => enMap.get(e.id) ?? e);
}
