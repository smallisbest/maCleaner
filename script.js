/* maCleaner marketing/manual page — language switcher */

const I18N = {
  en: {
    "nav.story": "Story",
    "nav.features": "Features",
    "nav.manual": "Manual",
    "nav.install": "Install",
    "nav.faq": "FAQ",

    "hero.tagline": "Small is beautiful, Simple is best.",
    "hero.sub": "A tiny macOS disk cleaner for moments when you just need to work.",
    "hero.cta.install": "Get started",
    "hero.cta.manual": "Read the manual",

    "story.kicker": "The story",
    "story.title": "Why maCleaner?",
    "story.p1": "You sit down to do the work that actually matters. You open your editor, start a build, or try to save a file — and then the message appears: <em>your disk is almost full</em>.",
    "story.p2": "So you stop. You start looking for things to delete. Caches, logs, old downloads, forgotten simulator snapshots buried three levels deep in Library folders you never asked to know about. Half an hour later, you've lost the thread of whatever you were doing.",
    "story.p3": "That's the pain we wanted to remove. maCleaner is small on purpose — and small is beautiful. It knows the handful of places on a Mac that are almost always safe to clean. It scans them quickly, shows you what it found, and lets you decide. Nothing more.",
    "story.motto": "Small is beautiful. Simple is best.",

    "features.kicker": "Features",
    "features.title": "What it does",
    "features.scan.title": "Background scan",
    "features.scan.body": "Scans run in the background. Results stream in as each category finishes — no waiting for the slowest one.",
    "features.stop.title": "Stop & resume",
    "features.stop.body": "Interrupt a scan anytime with ⌘. and resume with ⌘⇧R. Completed categories stay available.",
    "features.drilldown.title": "Drill down to files",
    "features.drilldown.body": "Expand any category to see groups. Open the file inspector to exclude individual files from deletion.",
    "features.custom.title": "Custom paths",
    "features.custom.body": "Built-in categories plus any custom directories you add yourself — all toggleable from Settings.",
    "features.direct.title": "One-tap direct delete",
    "features.direct.body": "Skip the summary and clean safe categories immediately when you're in a hurry.",
    "features.lang.title": "English & 한국어",
    "features.lang.body": "Default English, automatic Korean when your system is set to Korean. Manual override in Settings.",

    "cat.kicker": "Safe to clean",
    "cat.title": "Built-in scan targets",
    "cat.userCaches": "User caches",
    "cat.userLogs": "User logs",
    "cat.tmpFiles": "Temp files",
    "cat.trash": "Trash",
    "cat.xcodeDD": "Xcode DerivedData",
    "cat.xcodeArchive": "Xcode Archives",
    "cat.xcodeDevice": "Xcode Device Support",
    "cat.xcodeUser": "Xcode user caches",
    "cat.simCache": "iOS Simulator caches",
    "cat.simDevice": "iOS Simulator devices",
    "cat.homebrew": "Homebrew cache",
    "cat.npm": "npm cache",
    "cat.pip": "pip cache",
    "cat.docker": "Docker data",
    "cat.downloads": "Old downloads",
    "cat.ds": ".DS_Store files",

    "manual.kicker": "Manual",
    "manual.title": "How to use",
    "manual.s1.title": "1. Launch the app",
    "manual.s1.body": "A scan starts automatically in the background. Each row updates live as it finishes — you don't have to wait.",
    "manual.s2.title": "2. Review the summary",
    "manual.s2.body": "Each row shows size, group count, and file count. Safe categories are pre-selected for you. Hit the chevron to expand.",
    "manual.s3.title": "3. Pick precisely",
    "manual.s3.body": "Use the \"…\" menu on any row to select top N largest, larger than a size, or older than a date. Click the list icon on a detail to open the File Inspector and exclude individual files.",
    "manual.s4.title": "4. Delete",
    "manual.s4.body": "Click <em>Delete selected</em> to clean what you chose, or <em>Delete without summary</em> to clean all safe categories at once.",
    "manual.s5.title": "5. Add your own paths (optional)",
    "manual.s5.body": "Open Settings (⌘,) → Scan targets. Toggle built-in categories or add a custom directory (e.g., <code>~/Projects/*/node_modules</code>). System paths are blocked for safety.",
    "manual.shortcuts": "Keyboard shortcuts",
    "manual.kb.rescan": "Rescan",
    "manual.kb.stop": "Stop scan",
    "manual.kb.resume": "Resume scan",
    "manual.kb.settings": "Open Settings",

    "install.kicker": "Install",
    "install.title": "Installation",
    "install.intro": "maCleaner is distributed as a standard macOS <code>.dmg</code> or <code>.pkg</code>. Download, open, and drag maCleaner into your Applications folder.",
    "install.perm.title": "One-time: Full Disk Access",
    "install.perm.body": "On first launch, open System Settings → Privacy & Security → Full Disk Access, and add maCleaner. Because the app carries a stable code-sign identifier, macOS remembers the grant — it won't keep asking you on subsequent updates.",

    "faq.kicker": "FAQ",
    "faq.title": "Questions",
    "faq.q1": "Is it safe? Can it delete something important?",
    "faq.a1": "maCleaner only targets well-known user-level cache, log, trash, and build-output paths. Custom paths you add are validated — system locations (<code>/System</code>, <code>/usr</code>, <code>/bin</code>, etc.) are blocked. Every delete except \"direct delete\" requires explicit confirmation.",
    "faq.q2": "Will it keep asking me for folder permission?",
    "faq.a2": "No — once you grant Full Disk Access in System Settings, the decision persists because the app carries a stable code-sign identifier.",
    "faq.q4": "What's the difference from CleanMyMac, etc.?",
    "faq.a4": "maCleaner is intentionally minimal: no ads, no subscriptions, no telemetry. A single binary, a single settings screen, a single source tree you can read in an afternoon.",

  },

  ko: {
    "nav.story": "스토리",
    "nav.features": "기능",
    "nav.manual": "매뉴얼",
    "nav.install": "설치",
    "nav.faq": "자주 묻는 질문",

    "hero.tagline": "작은 것은 아름답다. 단순한 것이 최고다.",
    "hero.sub": "꼭 일을 해야 할 때를 위한, 가볍고 단순한 macOS 디스크 정리기.",
    "hero.cta.install": "시작하기",
    "hero.cta.manual": "매뉴얼 읽기",

    "story.kicker": "이야기",
    "story.title": "왜 maCleaner 인가?",
    "story.p1": "정말 해야 할 일을 시작하려고 자리에 앉습니다. 에디터를 열거나, 빌드를 돌리거나, 파일을 저장하려는데 — 그 순간 메시지가 뜹니다: <em>디스크가 거의 꽉 찼습니다</em>.",
    "story.p2": "작업은 멈춥니다. 지울 것을 찾기 시작합니다. 캐시, 로그, 오래된 다운로드, 본 적도 없는 Library 폴더 세 단계 안에 박혀 있는 시뮬레이터 스냅샷들. 30분 뒤, 원래 무엇을 하려고 했는지조차 잊어버립니다.",
    "story.p3": "바로 그 고통을 없애고 싶었습니다. maCleaner 는 일부러 작습니다 — 작은 것은 아름답습니다. Mac 에서 거의 언제나 안전하게 지울 수 있는 몇 곳만 알고, 그곳을 빠르게 스캔하고, 찾은 것을 보여주고, 여러분이 결정하게 할 뿐입니다.",
    "story.motto": "작은 것은 아름답다. 단순한 것이 최고다.",

    "features.kicker": "기능",
    "features.title": "무엇을 하나요",
    "features.scan.title": "백그라운드 스캔",
    "features.scan.body": "스캔은 백그라운드에서 동작합니다. 각 카테고리가 끝나는 즉시 결과가 스트리밍 됩니다 — 가장 느린 것을 기다릴 필요가 없습니다.",
    "features.stop.title": "중지 & 재개",
    "features.stop.body": "⌘. 으로 언제든 중지, ⌘⇧R 로 재개. 이미 완료된 카테고리는 그대로 유지됩니다.",
    "features.drilldown.title": "파일 단위 드릴다운",
    "features.drilldown.body": "카테고리를 펼쳐 그룹을 확인하고, 파일 인스펙터를 열어 개별 파일을 삭제에서 제외할 수 있습니다.",
    "features.custom.title": "사용자 경로 추가",
    "features.custom.body": "내장 카테고리 + 원하는 디렉토리를 직접 추가 — 설정에서 모두 토글 가능.",
    "features.direct.title": "원탭 즉시 삭제",
    "features.direct.body": "요약 단계를 건너뛰고 안전한 카테고리를 바로 정리할 수 있습니다.",
    "features.lang.title": "English & 한국어",
    "features.lang.body": "시스템 언어가 한국어면 자동 한국어, 아니면 영어. 설정에서 수동 변경도 가능합니다.",

    "cat.kicker": "안전하게 정리",
    "cat.title": "기본 스캔 대상",
    "cat.userCaches": "사용자 캐시",
    "cat.userLogs": "사용자 로그",
    "cat.tmpFiles": "임시 파일",
    "cat.trash": "휴지통",
    "cat.xcodeDD": "Xcode DerivedData",
    "cat.xcodeArchive": "Xcode Archives",
    "cat.xcodeDevice": "Xcode Device Support",
    "cat.xcodeUser": "Xcode 사용자 캐시",
    "cat.simCache": "iOS 시뮬레이터 캐시",
    "cat.simDevice": "iOS 시뮬레이터 디바이스",
    "cat.homebrew": "Homebrew 캐시",
    "cat.npm": "npm 캐시",
    "cat.pip": "pip 캐시",
    "cat.docker": "Docker 데이터",
    "cat.downloads": "오래된 다운로드",
    "cat.ds": ".DS_Store 파일",

    "manual.kicker": "매뉴얼",
    "manual.title": "사용 방법",
    "manual.s1.title": "1. 앱 실행",
    "manual.s1.body": "실행과 동시에 백그라운드 스캔이 시작됩니다. 각 행은 완료되는 즉시 실시간으로 갱신 — 기다릴 필요가 없습니다.",
    "manual.s2.title": "2. 요약 확인",
    "manual.s2.body": "각 행에 크기, 그룹 수, 파일 수가 표시됩니다. 안전한 카테고리는 자동 선택됩니다. chevron 을 눌러 펼쳐보세요.",
    "manual.s3.title": "3. 정밀 선택",
    "manual.s3.body": "각 행의 \"…\" 메뉴로 상위 N 개 / 크기 이상 / 기간 이상 선택이 가능합니다. 세부 항목의 리스트 아이콘을 누르면 파일 인스펙터가 열려 개별 파일을 삭제에서 제외할 수 있습니다.",
    "manual.s4.title": "4. 삭제",
    "manual.s4.body": "<em>선택 삭제</em>로 고른 항목만 정리하거나, <em>요약 없이 바로 삭제</em>로 안전 카테고리 전체를 한 번에 정리하세요.",
    "manual.s5.title": "5. 내 경로 추가 (선택)",
    "manual.s5.body": "설정 (⌘,) → 스캔 대상. 내장 카테고리 토글 + 사용자 경로 추가 (예: <code>~/Projects/*/node_modules</code>). 시스템 경로는 안전을 위해 차단됩니다.",
    "manual.shortcuts": "키보드 단축키",
    "manual.kb.rescan": "다시 스캔",
    "manual.kb.stop": "스캔 중지",
    "manual.kb.resume": "스캔 재개",
    "manual.kb.settings": "설정 열기",

    "install.kicker": "설치",
    "install.title": "설치 방법",
    "install.intro": "maCleaner 는 표준 macOS <code>.dmg</code> 또는 <code>.pkg</code> 로 배포됩니다. 다운로드한 파일을 열어 maCleaner 를 Applications 폴더로 드래그하세요.",
    "install.perm.title": "한 번만: 전체 디스크 접근 권한",
    "install.perm.body": "첫 실행 시 시스템 설정 → 개인정보 보호 및 보안 → 전체 디스크 접근 권한에서 maCleaner 를 추가하세요. 앱이 고정 코드 서명 ID 를 갖기 때문에, 한 번 허용하면 이후 업데이트에서도 권한을 다시 묻지 않습니다.",

    "faq.kicker": "자주 묻는 질문",
    "faq.title": "질문들",
    "faq.q1": "안전한가요? 중요한 걸 지우지 않나요?",
    "faq.a1": "maCleaner 는 사용자 레벨의 잘 알려진 캐시/로그/휴지통/빌드 산출물 경로만 대상으로 합니다. 직접 추가한 경로는 검증되며 시스템 위치 (<code>/System</code>, <code>/usr</code>, <code>/bin</code> 등) 는 차단됩니다. \"바로 삭제\"를 제외한 모든 삭제는 확인 단계를 거칩니다.",
    "faq.q2": "매번 폴더 권한을 묻지 않나요?",
    "faq.a2": "아니오 — 한 번 시스템 설정에서 전체 디스크 접근 권한을 허용하면 고정 코드 서명 ID 덕분에 그 결정이 유지됩니다.",
    "faq.q4": "CleanMyMac 같은 것과 무엇이 다른가요?",
    "faq.a4": "maCleaner 는 의도적으로 최소한입니다: 광고 없음, 구독 없음, 수집 없음. 단일 바이너리, 단일 설정 화면, 하루면 다 읽을 수 있는 단일 소스 트리.",

  }
};

const STORAGE_KEY = "maCleaner.site.lang";

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) {
      el.innerHTML = dict[key];
    }
  });
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  try { localStorage.setItem(STORAGE_KEY, lang); } catch(_) {}
}

function detectDefaultLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
  } catch(_) {}
  return (navigator.language || "en").toLowerCase().startsWith("ko") ? "ko" : "en";
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(detectDefaultLang());
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
  // Smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
