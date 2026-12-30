const SUPPORTED_LANGUAGES = ['ko', 'en', 'ja', 'zh', 'zh-TW', 'vi', 'es', 'fr', 'de', 'pt', 'id', 'it', 'th', 'ar', 'ru', 'tr'];
const DEFAULT_LANGUAGE = 'ko';
const LANGUAGE_STORAGE_KEY = 'kitsnyang-promotion-language';

const TRANSLATIONS = {
  ko: {
    'common.appName': '키츠냥',
    'common.header.aria': '주요 탐색',
    'common.home.aria': 'skyepodium 홈',
    'common.nav.aria': '페이지',
    'common.language.aria': '언어 선택',
    'common.language.ko': '한국어',
    'common.language.en': 'English',
    'common.language.ja': '日本語',
    'common.language.zh': '简体中文',
    'common.language.zhTW': '繁體中文',
    'common.language.vi': 'Tiếng Việt',
    'common.language.es': 'Español',
    'common.language.fr': 'Français',
    'common.language.de': '독일어',
    'common.language.pt': '포르투갈어',
    'common.language.id': '인도네시아어',
    'common.language.it': '이탈리아어',
    'common.language.th': '태국어',
    'common.language.ar': '아랍어',
    'common.language.ru': '러시아어',
    'common.language.tr': '터키어',
    'home.meta.description': 'skyepodium의 작업과 서비스를 소개하는 정적 프로모션 사이트',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': '작은 서비스, 선명한 상호작용.',
    'home.hero.title': '작게 만들고,<br />오래 쓰게 다듬습니다.',
    'home.hero.lead':
      '앱, 도구, 장난감 같은 서비스를 만들고 고칩니다. 지금은 아침 알람 앱 <a href="./kitsnyang.html">키츠냥</a>을 정리 중입니다.',
    'home.hero.cta': '키츠냥 보기',
    'home.actions.aria': '대표 작업',
    'home.project.body': '무료, 광고 없음, 여러 알림음. 아침을 조금 덜 미워하게 만드는 알람.',
    'home.project.linkAria': '키츠냥 소개 페이지로 이동',
    'kurotty.nav': 'Kurotty',
    'kurotty.meta.description':
      'Kurotty는 Swift, Zig, Metal로 만든 macOS 우선 터미널 에뮬레이터입니다. 최신 알파 macOS 빌드를 다운로드하세요.',
    'kurotty.meta.title': 'Kurotty - macOS terminal emulator',
    'kurotty.hero.eyebrow': 'macOS terminal emulator',
    'kurotty.hero.title': 'Kurotty',
    'kurotty.hero.lead':
      'Kurotty는 Swift/AppKit, Zig, Metal로 만든 조용하고 선명한 macOS 터미널입니다.',
    'kurotty.download.primary': 'Download for macOS',
    'kurotty.download.secondary': 'View releases',
    'kurotty.download.note':
      '최신 알파 릴리즈. Intel 및 Apple Silicon Mac용 Universal DMG. macOS 14 이상 권장.',
    'kurotty.visual.aria': '애니메이션 Kurotty 캐릭터와 터미널 미리보기',
    'kurotty.icon.alt': 'Kurotty 고양이 앱 아이콘',
    'kurotty.preview.alt': 'Kurotty 터미널 앱 미리보기',
    'kurotty.badge.native': 'Native AppKit',
    'kurotty.badge.metal': 'Metal renderer',
    'kurotty.badge.zig': 'Zig core',
    'kurotty.badge.ime': 'IME aware',
    'kurotty.about.eyebrow': 'Shape',
    'kurotty.about.title': 'Native shell outside. Terminal engine inside.',
    'kurotty.about.body':
      'macOS가 잘하는 일은 AppKit에 두고, 터미널 상태와 렌더링 경계는 Zig와 Metal 쪽으로 단단하게 모읍니다.',
    'kurotty.feature.native.title': 'Native surface',
    'kurotty.feature.native.body': 'macOS windows, tabs, splits, menus, pasteboard, and input live where they belong.',
    'kurotty.feature.render.title': 'Sharp renderer',
    'kurotty.feature.render.body': 'Metal draws glyphs, backgrounds, cursor, underline, and strikethrough with direct control.',
    'kurotty.feature.protocol.title': 'Terminal detail',
    'kurotty.feature.protocol.body': '16-color, 256-color, truecolor, OSC title, working directory, and notification paths are already wired.',
    'kurotty.closing.eyebrow': 'Open source',
    'kurotty.closing.title': 'Alpha builds are on GitHub.',
    'kurotty.closing.body': 'MIT licensed. Early, useful, and still being shaped.',
    'kurotty.github': 'GitHub repository',
    'kitsnyang.meta.description':
      '키츠냥은 무료이고 광고 없는 아침 알람 앱입니다. 여러 알림음과 감각적인 알람 설정 화면을 제공합니다.',
    'kitsnyang.meta.title': '키츠냥 - 아침을 조금 덜 미워하게 만드는 알람',
    'kitsnyang.hero.eyebrow': '무료 알람 앱 / 광고 없음',
    'kitsnyang.hero.line': '아침을 조금 덜 미워하게 만드는 알람.',
    'kitsnyang.proof.aria': '키츠냥 핵심 특징',
    'kitsnyang.proof.free': '무료',
    'kitsnyang.proof.noAds': '광고 없음',
    'kitsnyang.proof.sounds': '여러 알림음',
    'kitsnyang.heroStage.aria': '키츠냥 앱 화면 미리보기',
    'kitsnyang.icon.alt': '키츠냥 앱 아이콘',
    'kitsnyang.phone.list.aria': '알람 목록 화면 예시',
    'kitsnyang.phone.sound.aria': '알림음 선택 화면 예시',
    'kitsnyang.alarm.daily': '매일',
    'kitsnyang.alarm.weekdays': '평일',
    'kitsnyang.alarm.weekend': '주말',
    'kitsnyang.sound.label': '알림음',
    'kitsnyang.sound.featured': '거제도의 바람',
    'kitsnyang.sound.caption': '푸른바다의 냄새',
    'kitsnyang.statement.eyebrow': '소음 없이',
    'kitsnyang.statement.title': '필요한 것만 남겼습니다.',
    'kitsnyang.statement.free': '무료',
    'kitsnyang.statement.noAds': '광고 없음',
    'kitsnyang.statement.music': '음악 여러 개',
    'kitsnyang.statement.morning': '아침 전용',
    'kitsnyang.showcase.eyebrow': '네 개의 화면',
    'kitsnyang.showcase.title': '네 화면이면 충분해요.',
    'kitsnyang.showcase.body': '시간을 고르고, 색을 고르고, 소리를 고르고, 아침에 끄면 끝.',
    'kitsnyang.showcase.aria': '키츠냥 주요 화면 4개',
    'kitsnyang.screen.list.title': '알람 목록',
    'kitsnyang.screen.list.body': '켜진 알람만 선명하게.',
    'kitsnyang.screen.time.title': '시간 설정',
    'kitsnyang.screen.time.body': '휠은 가볍고 정확하게.',
    'kitsnyang.screen.sound.title': '알림음',
    'kitsnyang.sound.wizard': '마법사의 새벽',
    'kitsnyang.sound.orum': '오름바람 올라라',
    'kitsnyang.sound.orum.poem': '제주 오름길을 따라,\n걱정도 바람처럼 가벼워진다.',
    'kitsnyang.sound.orum.highlight': '오름길',
    'kitsnyang.sound.today': '오늘이 켜져',
    'kitsnyang.sound.today.poem': '띵띵, 눈을 떠\n오늘이 널 기다려',
    'kitsnyang.sound.today.highlight': '눈을 떠',
    'kitsnyang.sound.jeju': '제주 귤톡톡',
    'kitsnyang.sound.jeju.poem': '노란 햇살이 톡 터지고,\n기분까지 새콤달콤해진다.',
    'kitsnyang.sound.jeju.highlight': '톡',
    'kitsnyang.sound.stayBlue': '네온의 바다로',
    'kitsnyang.sound.stayBlue.poem': '네온의 물결 속에,\n푸른 여운이 아직 머문다.',
    'kitsnyang.sound.stayBlue.highlight': '푸른 여운',
    'kitsnyang.sound.dawn': '새벽의 서곡',
    'kitsnyang.screen.dismiss.title': '알람 해제',
    'kitsnyang.screen.dismiss.action': '끄기',
    'kitsnyang.screen.dismiss.body': '눈 뜨면 바로 알 수 있게.',
    'kitsnyang.sounds.eyebrow': '알림음',
    'kitsnyang.sounds.title': '기분마다 다른 아침.',
    'kitsnyang.sounds.body': '앱의 첫 순서대로, 지금 바로 짧게 들어보세요.',
    'kitsnyang.sounds.aria': '대표 알림음 재생 플레이어',
    'kitsnyang.sound.paradise': '파라파라다이스',
    'kitsnyang.sound.paradise.poem': '생각은 잠시 내려놓고,\n파라파라나 춰야겠다.',
    'kitsnyang.sound.paradise.highlight': '파라파라',
    'kitsnyang.sound.geoje': '거제도의 바람',
    'kitsnyang.sound.geoje.poem': '창문틈으로 번진,\n푸른바다의 냄새',
    'kitsnyang.sound.geoje.highlight': '푸른바다',
    'kitsnyang.sound.ventanas': '빛나는 바다의 창',
    'kitsnyang.sound.ventanas.poem': '바다 위 별처럼 빛나는 창,\n도시는 천천히 춤을 시작한다.',
    'kitsnyang.sound.ventanas.highlight': '빛나는 창',
    'kitsnyang.sound.infinite': '무한의 회랑',
    'kitsnyang.player.eyebrow': '지금 미리듣기',
    'kitsnyang.player.ready': '트랙을 눌러 재생하세요.',
    'kitsnyang.player.playing': '재생 중',
    'kitsnyang.player.paused': '일시정지됨',
    'kitsnyang.player.ended': '다시 들으려면 재생을 누르세요.',
    'kitsnyang.player.play': '재생',
    'kitsnyang.player.pause': '일시정지',
    'kitsnyang.player.error': '이 트랙을 재생할 수 없습니다.',
    'kitsnyang.closing.eyebrow': '부드럽게 일어나기',
    'kitsnyang.closing.title': '일어나는 일도<br />조금은 귀여울 수 있게.',
    'kitsnyang.closing.body': '키츠냥은 무료이고, 광고가 없고, 아침을 위한 소리를 고릅니다.',
  },
  en: {
    'common.appName': 'Kitsnyang',
    'common.header.aria': 'Primary navigation',
    'common.home.aria': 'skyepodium home',
    'common.nav.aria': 'Pages',
    'common.language.aria': 'Choose language',
    'common.language.ko': 'Korean',
    'common.language.en': 'English',
    'common.language.ja': 'Japanese',
    'common.language.zh': 'Simplified Chinese',
    'common.language.zhTW': 'Traditional Chinese',
    'common.language.vi': 'Vietnamese',
    'common.language.es': 'Spanish',
    'common.language.fr': 'French',
    'common.language.de': 'German',
    'common.language.pt': 'Portuguese',
    'common.language.id': 'Indonesian',
    'common.language.it': 'Italian',
    'common.language.th': 'Thai',
    'common.language.ar': 'Arabic',
    'common.language.ru': 'Russian',
    'common.language.tr': 'Turkish',
    'home.meta.description': 'A static promotion site for skyepodium projects and services.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Tiny services, crisp interactions.',
    'home.hero.title': 'Small services,<br />refined to last.',
    'home.hero.lead':
      'I build and polish apps, tools, and small digital toys. Right now I am shaping <a href="./kitsnyang.html">키츠냥</a>, a morning alarm app.',
    'home.hero.cta': 'View 키츠냥',
    'home.actions.aria': 'Featured work',
    'home.project.body': 'Free, no ads, multiple alarm sounds. An alarm that makes mornings a little easier.',
    'home.project.linkAria': 'Go to the 키츠냥 service page',
    'kurotty.nav': 'Kurotty',
    'kurotty.meta.description':
      'Kurotty is a macOS-first terminal emulator built with Swift, Zig, and Metal. Download the latest alpha build for macOS.',
    'kurotty.meta.title': 'Kurotty - macOS terminal emulator',
    'kurotty.hero.eyebrow': 'macOS terminal emulator',
    'kurotty.hero.title': 'Kurotty',
    'kurotty.hero.lead':
      'Kurotty is a quiet, sharp macOS terminal built with Swift/AppKit, Zig, and Metal.',
    'kurotty.download.primary': 'Download for macOS',
    'kurotty.download.secondary': 'View releases',
    'kurotty.download.note':
      'Latest alpha release. Universal DMG for Intel and Apple Silicon Macs. macOS 14 or newer recommended.',
    'kurotty.visual.aria': 'Animated Kurotty mascot and terminal preview',
    'kurotty.icon.alt': 'Kurotty cat app icon',
    'kurotty.preview.alt': 'Kurotty terminal app preview',
    'kurotty.badge.native': 'Native AppKit',
    'kurotty.badge.metal': 'Metal renderer',
    'kurotty.badge.zig': 'Zig core',
    'kurotty.badge.ime': 'IME aware',
    'kurotty.about.eyebrow': 'Shape',
    'kurotty.about.title': 'Native shell outside. Terminal engine inside.',
    'kurotty.about.body':
      'The macOS layer handles the parts macOS should own. Zig and Metal keep the terminal state and rendering path tight.',
    'kurotty.feature.native.title': 'Native surface',
    'kurotty.feature.native.body': 'macOS windows, tabs, splits, menus, pasteboard, and input live where they belong.',
    'kurotty.feature.render.title': 'Sharp renderer',
    'kurotty.feature.render.body': 'Metal draws glyphs, backgrounds, cursor, underline, and strikethrough with direct control.',
    'kurotty.feature.protocol.title': 'Terminal detail',
    'kurotty.feature.protocol.body': '16-color, 256-color, truecolor, OSC title, working directory, and notification paths are already wired.',
    'kurotty.closing.eyebrow': 'Open source',
    'kurotty.closing.title': 'Alpha builds are on GitHub.',
    'kurotty.closing.body': 'MIT licensed. Early, useful, and still being shaped.',
    'kurotty.github': 'GitHub repository',
    'kitsnyang.meta.description':
      '키츠냥 is a free, no-ad morning alarm app with multiple alarm sounds and a playful alarm setup screen.',
    'kitsnyang.meta.title': '키츠냥 - A gentler morning alarm',
    'kitsnyang.hero.eyebrow': 'Free alarm app / no ads',
    'kitsnyang.hero.line': 'A morning alarm that makes waking up a little easier.',
    'kitsnyang.proof.aria': 'Key 키츠냥 features',
    'kitsnyang.proof.free': 'Free',
    'kitsnyang.proof.noAds': 'No ads',
    'kitsnyang.proof.sounds': 'Many sounds',
    'kitsnyang.heroStage.aria': 'Preview of the 키츠냥 app screens',
    'kitsnyang.icon.alt': '키츠냥 app icon',
    'kitsnyang.phone.list.aria': 'Example alarm list screen',
    'kitsnyang.phone.sound.aria': 'Example alarm sound selection screen',
    'kitsnyang.alarm.daily': 'Daily',
    'kitsnyang.alarm.weekdays': 'Weekdays',
    'kitsnyang.alarm.weekend': 'Weekend',
    'kitsnyang.sound.label': 'Alarm sound',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'Blue salt breeze',
    'kitsnyang.statement.eyebrow': 'No noise',
    'kitsnyang.statement.title': 'Only what you need.',
    'kitsnyang.statement.free': 'Free',
    'kitsnyang.statement.noAds': 'No ads',
    'kitsnyang.statement.music': 'Multiple tracks',
    'kitsnyang.statement.morning': 'Made for mornings',
    'kitsnyang.showcase.eyebrow': 'Four screens',
    'kitsnyang.showcase.title': 'Four screens are enough.',
    'kitsnyang.showcase.body': 'Pick the time, pick the color, pick the sound, and turn it off in the morning.',
    'kitsnyang.showcase.aria': 'Four main 키츠냥 screens',
    'kitsnyang.screen.list.title': 'Alarm list',
    'kitsnyang.screen.list.body': 'Only active alarms stand out.',
    'kitsnyang.screen.time.title': 'Set time',
    'kitsnyang.screen.time.body': 'The wheel stays light and precise.',
    'kitsnyang.screen.sound.title': 'Alarm sounds',
    'kitsnyang.sound.wizard': 'Spellbreak Dawn',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.orum.poem': 'Along a Jeju orum trail,\nworries lift light on the wind.',
    'kitsnyang.sound.orum.highlight': 'orum',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.sound.today.poem': 'Ding ding. Eyes open.\nThe day is already waiting.',
    'kitsnyang.sound.today.highlight': 'Eyes open',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.jeju.poem': 'Golden sunlight pops open,\nand the whole mood turns sweet-tart.',
    'kitsnyang.sound.jeju.highlight': 'pops',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.stayBlue.poem': 'Even as you melt into neon,\nthe blue afterglow stays.',
    'kitsnyang.sound.stayBlue.highlight': 'blue afterglow',
    'kitsnyang.sound.dawn': 'Dawn Overture',
    'kitsnyang.screen.dismiss.title': 'Dismiss alarm',
    'kitsnyang.screen.dismiss.action': 'Dismiss',
    'kitsnyang.screen.dismiss.body': 'Clear at a glance when you wake.',
    'kitsnyang.sounds.eyebrow': 'Alarm sounds',
    'kitsnyang.sounds.title': 'A different morning for each mood.',
    'kitsnyang.sounds.body': 'Preview the first tracks in the same order as the app.',
    'kitsnyang.sounds.aria': 'Featured alarm sound player',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.paradise.poem': 'Set the thoughts down for a minute.\nTime to para para.',
    'kitsnyang.sound.paradise.highlight': 'para para',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.geoje.poem': 'A blue salt breeze\nslips through the window.',
    'kitsnyang.sound.geoje.highlight': 'blue salt',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.sound.ventanas.poem': 'Windows shine like stars over the sea,\nand the city lights begin to dance.',
    'kitsnyang.sound.ventanas.highlight': 'stars over the sea',
    'kitsnyang.sound.infinite': 'Endless Corridor',
    'kitsnyang.player.eyebrow': 'Now previewing',
    'kitsnyang.player.ready': 'Tap a track to play.',
    'kitsnyang.player.playing': 'Playing',
    'kitsnyang.player.paused': 'Paused',
    'kitsnyang.player.ended': 'Press play to hear it again.',
    'kitsnyang.player.play': 'Play',
    'kitsnyang.player.pause': 'Pause',
    'kitsnyang.player.error': 'This track cannot be played.',
    'kitsnyang.closing.eyebrow': 'Wake softly',
    'kitsnyang.closing.title': 'Even waking up<br />can be a little cute.',
    'kitsnyang.closing.body': '키츠냥 is free, has no ads, and lets you choose sounds made for morning.',
  },
  ja: {
    'common.appName': 'キツニャン',
    'common.header.aria': '主要ナビゲーション',
    'common.home.aria': 'skyepodium ホーム',
    'common.nav.aria': 'ページ',
    'common.language.aria': '言語を選択',
    'common.language.ko': '韓国語',
    'common.language.en': '英語',
    'common.language.ja': '日本語',
    'common.language.zh': '簡体字中国語',
    'common.language.zhTW': '繁体字中国語',
    'common.language.vi': 'ベトナム語',
    'common.language.es': 'スペイン語',
    'common.language.fr': 'フランス語',
    'home.meta.description': 'skyepodiumの制作物とサービスを紹介する静的プロモーションサイト。',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': '小さなサービス、くっきりした操作感。',
    'home.hero.title': '小さく作り、<br />長く使えるように磨く。',
    'home.hero.lead':
      'アプリ、ツール、小さなサービスを作って磨いています。今は朝のアラームアプリ <a href="./kitsnyang.html">키츠냥</a> を整えています。',
    'home.hero.cta': '키츠냥を見る',
    'home.actions.aria': '代表的な制作物',
    'home.project.body': '無料、広告なし、複数の通知音。朝が少しだけ楽になるアラーム。',
    'home.project.linkAria': '키츠냥の紹介ページへ移動',
    'kitsnyang.meta.description':
      '키츠냥は無料で広告のない朝のアラームアプリです。複数の通知音と気持ちよいアラーム設定画面を備えています。',
    'kitsnyang.meta.title': '키츠냥 - 朝が少しだけ楽になるアラーム',
    'kitsnyang.hero.eyebrow': '無料アラームアプリ / 広告なし',
    'kitsnyang.hero.line': '朝が少しだけ楽になるアラーム。',
    'kitsnyang.proof.aria': '키츠냥の主な特徴',
    'kitsnyang.proof.free': '無料',
    'kitsnyang.proof.noAds': '広告なし',
    'kitsnyang.proof.sounds': '複数の通知音',
    'kitsnyang.heroStage.aria': '키츠냥アプリ画面のプレビュー',
    'kitsnyang.icon.alt': '키츠냥アプリアイコン',
    'kitsnyang.phone.list.aria': 'アラーム一覧画面の例',
    'kitsnyang.phone.sound.aria': '通知音選択画面の例',
    'kitsnyang.alarm.daily': '毎日',
    'kitsnyang.alarm.weekdays': '平日',
    'kitsnyang.alarm.weekend': '週末',
    'kitsnyang.sound.label': '通知音',
    'kitsnyang.sound.featured': '巨済の潮風',
    'kitsnyang.sound.caption': '青い海の匂い',
    'kitsnyang.statement.eyebrow': 'ノイズなし',
    'kitsnyang.statement.title': '必要なものだけ残しました。',
    'kitsnyang.statement.free': '無料',
    'kitsnyang.statement.noAds': '広告なし',
    'kitsnyang.statement.music': '複数の音楽',
    'kitsnyang.statement.morning': '朝専用',
    'kitsnyang.showcase.eyebrow': '4つの画面',
    'kitsnyang.showcase.title': '4画面で十分です。',
    'kitsnyang.showcase.body': '時間を選び、色を選び、音を選び、朝に止めるだけ。',
    'kitsnyang.showcase.aria': '키츠냥の主な4画面',
    'kitsnyang.screen.list.title': 'アラーム一覧',
    'kitsnyang.screen.list.body': 'オンのアラームだけをはっきりと。',
    'kitsnyang.screen.time.title': '時刻設定',
    'kitsnyang.screen.time.body': 'ホイールは軽く、正確に。',
    'kitsnyang.screen.sound.title': '通知音',
    'kitsnyang.sound.wizard': '魔法使いの夜明け',
    'kitsnyang.sound.orum': 'オルム風よ上がれ',
    'kitsnyang.sound.orum.poem': '済州のオルム道を歩けば、\n悩みも風みたいに軽くなる。',
    'kitsnyang.sound.orum.highlight': 'オルム道',
    'kitsnyang.sound.today': '今日が灯る',
    'kitsnyang.sound.today.poem': 'リンリン、目を開けて。\n今日がもう君を待っている。',
    'kitsnyang.sound.today.highlight': '目を開けて',
    'kitsnyang.sound.jeju': '済州みかんトクトク',
    'kitsnyang.sound.jeju.poem': '黄色い陽ざしがトクッとはじけて、\n気分まで甘酸っぱくなる。',
    'kitsnyang.sound.jeju.highlight': 'トクッ',
    'kitsnyang.sound.stayBlue': 'ネオンの海へ',
    'kitsnyang.sound.stayBlue.poem': 'ネオンの海に溶けても、\n青い余韻だけはまだ消えない。',
    'kitsnyang.sound.stayBlue.highlight': '青い余韻',
    'kitsnyang.sound.dawn': '夜明けの序曲',
    'kitsnyang.screen.dismiss.title': 'アラーム解除',
    'kitsnyang.screen.dismiss.action': '解除',
    'kitsnyang.screen.dismiss.body': '目覚めたらすぐ分かるように。',
    'kitsnyang.sounds.eyebrow': '通知音',
    'kitsnyang.sounds.title': '気分に合わせて朝を変える。',
    'kitsnyang.sounds.body': 'アプリと同じ先頭順で、短く試聴できます。',
    'kitsnyang.sounds.aria': '代表的な通知音プレイヤー',
    'kitsnyang.sound.paradise': 'パラパラダイス',
    'kitsnyang.sound.paradise.poem': '考えごとはいったん置いて、\n今はパラパラを踊ろう。',
    'kitsnyang.sound.paradise.highlight': 'パラパラ',
    'kitsnyang.sound.geoje': '巨済の潮風',
    'kitsnyang.sound.geoje.poem': '窓の隙間から、\n青い海の匂いがすべり込む。',
    'kitsnyang.sound.geoje.highlight': '青い海',
    'kitsnyang.sound.ventanas': 'きらめく海の窓',
    'kitsnyang.sound.ventanas.poem': '海の上の星みたいに窓が光り、\n街の灯りがゆっくり踊りはじめる。',
    'kitsnyang.sound.ventanas.highlight': '窓が光り',
    'kitsnyang.sound.infinite': '無限回廊',
    'kitsnyang.player.eyebrow': '今の試聴',
    'kitsnyang.player.ready': 'トラックを押すと再生します。',
    'kitsnyang.player.playing': '再生中',
    'kitsnyang.player.paused': '一時停止中',
    'kitsnyang.player.ended': 'もう一度聴くには再生を押してください。',
    'kitsnyang.player.play': '再生',
    'kitsnyang.player.pause': '一時停止',
    'kitsnyang.player.error': 'このトラックを再生できません。',
    'kitsnyang.closing.eyebrow': 'やさしく起きる',
    'kitsnyang.closing.title': '起きることも<br />少しだけかわいく。',
    'kitsnyang.closing.body': '키츠냥は無料で、広告がなく、朝のための音を選べます。',
  },
  zh: {
    'common.appName': '奇茨喵',
    'common.header.aria': '主导航',
    'common.home.aria': 'skyepodium 首页',
    'common.nav.aria': '页面',
    'common.language.aria': '选择语言',
    'common.language.ko': '韩语',
    'common.language.en': '英语',
    'common.language.ja': '日语',
    'common.language.zh': '简体中文',
    'common.language.zhTW': '繁体中文',
    'common.language.vi': '越南语',
    'common.language.es': '西班牙语',
    'common.language.fr': '法语',
    'home.meta.description': '介绍 skyepodium 项目与服务的静态宣传网站。',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': '小型服务，清晰互动。',
    'home.hero.title': '做得小，<br />打磨到能长久使用。',
    'home.hero.lead':
      '我制作并打磨应用、工具和小型数字服务。现在正在整理晨间闹钟应用 <a href="./kitsnyang.html">키츠냥</a>。',
    'home.hero.cta': '查看 키츠냥',
    'home.actions.aria': '代表项目',
    'home.project.body': '免费、无广告、多种闹钟音。让早晨稍微轻松一点的闹钟。',
    'home.project.linkAria': '前往 키츠냥 介绍页',
    'kitsnyang.meta.description':
      '키츠냥 是一款免费且无广告的晨间闹钟应用，提供多种闹钟音和清爽的闹钟设置界面。',
    'kitsnyang.meta.title': '키츠냥 - 让早晨稍微轻松一点的闹钟',
    'kitsnyang.hero.eyebrow': '免费闹钟应用 / 无广告',
    'kitsnyang.hero.line': '让起床稍微轻松一点的晨间闹钟。',
    'kitsnyang.proof.aria': '키츠냥 的主要特色',
    'kitsnyang.proof.free': '免费',
    'kitsnyang.proof.noAds': '无广告',
    'kitsnyang.proof.sounds': '多种闹钟音',
    'kitsnyang.heroStage.aria': '키츠냥 应用界面预览',
    'kitsnyang.icon.alt': '키츠냥 应用图标',
    'kitsnyang.phone.list.aria': '闹钟列表界面示例',
    'kitsnyang.phone.sound.aria': '闹钟音选择界面示例',
    'kitsnyang.alarm.daily': '每天',
    'kitsnyang.alarm.weekdays': '工作日',
    'kitsnyang.alarm.weekend': '周末',
    'kitsnyang.sound.label': '闹钟音',
    'kitsnyang.sound.featured': '巨济海风',
    'kitsnyang.sound.caption': '蓝色海风',
    'kitsnyang.statement.eyebrow': '没有噪音',
    'kitsnyang.statement.title': '只留下需要的东西。',
    'kitsnyang.statement.free': '免费',
    'kitsnyang.statement.noAds': '无广告',
    'kitsnyang.statement.music': '多首音乐',
    'kitsnyang.statement.morning': '专为早晨',
    'kitsnyang.showcase.eyebrow': '四个界面',
    'kitsnyang.showcase.title': '四个界面就够了。',
    'kitsnyang.showcase.body': '选时间、选颜色、选声音，早上关掉就结束。',
    'kitsnyang.showcase.aria': '키츠냥 主要四个界面',
    'kitsnyang.screen.list.title': '闹钟列表',
    'kitsnyang.screen.list.body': '只让开启的闹钟清楚显示。',
    'kitsnyang.screen.time.title': '设置时间',
    'kitsnyang.screen.time.body': '滚轮轻巧又准确。',
    'kitsnyang.screen.sound.title': '闹钟音',
    'kitsnyang.sound.wizard': '破咒黎明',
    'kitsnyang.sound.orum': '小丘风，起来吧',
    'kitsnyang.sound.orum.poem': '沿着济州小丘路走，\n烦恼也像风一样变轻。',
    'kitsnyang.sound.orum.highlight': '小丘路',
    'kitsnyang.sound.today': '今天亮了',
    'kitsnyang.sound.today.poem': '叮叮，睁开眼。\n今天已经在等你。',
    'kitsnyang.sound.today.highlight': '睁开眼',
    'kitsnyang.sound.jeju': '济州橘子啵啵',
    'kitsnyang.sound.jeju.poem': '黄色阳光啵地绽开，\n心情也变得酸甜。',
    'kitsnyang.sound.jeju.highlight': '啵',
    'kitsnyang.sound.stayBlue': '驶向霓虹之海',
    'kitsnyang.sound.stayBlue.poem': '即使融进霓虹之海，\n蓝色余韵仍没有散去。',
    'kitsnyang.sound.stayBlue.highlight': '蓝色余韵',
    'kitsnyang.sound.dawn': '黎明序曲',
    'kitsnyang.screen.dismiss.title': '关闭闹钟',
    'kitsnyang.screen.dismiss.action': '关闭',
    'kitsnyang.screen.dismiss.body': '睁开眼就能一眼看懂。',
    'kitsnyang.sounds.eyebrow': '闹钟音',
    'kitsnyang.sounds.title': '每种心情都有不同早晨。',
    'kitsnyang.sounds.body': '按照应用中的前几首顺序，直接短暂试听。',
    'kitsnyang.sounds.aria': '代表闹钟音播放器',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.paradise.poem': '先把脑袋放空，\n现在只管跳 ParaPara。',
    'kitsnyang.sound.paradise.highlight': 'ParaPara',
    'kitsnyang.sound.geoje': '巨济海风',
    'kitsnyang.sound.geoje.poem': '蓝色海风，\n从窗缝悄悄溜进来。',
    'kitsnyang.sound.geoje.highlight': '蓝色海风',
    'kitsnyang.sound.ventanas': '闪亮的海窗',
    'kitsnyang.sound.ventanas.poem': '窗像海上的星星一样发亮，\n城市灯火也开始跳舞。',
    'kitsnyang.sound.ventanas.highlight': '海上的星星',
    'kitsnyang.sound.infinite': '无尽回廊',
    'kitsnyang.player.eyebrow': '正在试听',
    'kitsnyang.player.ready': '点击曲目即可播放。',
    'kitsnyang.player.playing': '播放中',
    'kitsnyang.player.paused': '已暂停',
    'kitsnyang.player.ended': '想再听一次，请按播放。',
    'kitsnyang.player.play': '播放',
    'kitsnyang.player.pause': '暂停',
    'kitsnyang.player.error': '无法播放此曲目。',
    'kitsnyang.closing.eyebrow': '温柔醒来',
    'kitsnyang.closing.title': '起床这件事<br />也可以有点可爱。',
    'kitsnyang.closing.body': '키츠냥 免费、无广告，并让你选择为早晨准备的声音。',
  },
  'zh-TW': {
    'common.appName': '奇茲喵',
    'common.header.aria': '主要導覽',
    'common.home.aria': 'skyepodium 首頁',
    'common.nav.aria': '頁面',
    'common.language.aria': '選擇語言',
    'common.language.ko': '韓文',
    'common.language.en': '英文',
    'common.language.ja': '日文',
    'common.language.zh': '簡體中文',
    'common.language.zhTW': '繁體中文',
    'common.language.vi': '越南文',
    'common.language.es': '西班牙文',
    'common.language.fr': '法文',
    'home.meta.description': '介紹 skyepodium 作品與服務的靜態宣傳網站。',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': '小型服務，清楚俐落的互動。',
    'home.hero.title': '做得小，<br />打磨到能長久使用。',
    'home.hero.lead':
      '我製作並打磨應用程式、工具和小型數位服務。現在正在整理晨間鬧鐘應用 <a href="./kitsnyang.html">키츠냥</a>。',
    'home.hero.cta': '查看 키츠냥',
    'home.actions.aria': '代表作品',
    'home.project.body': '免費、無廣告、多種鬧鐘音。讓早晨稍微輕鬆一點的鬧鐘。',
    'home.project.linkAria': '前往 키츠냥 介紹頁',
    'kitsnyang.meta.description':
      '키츠냥 是免費且無廣告的晨間鬧鐘應用，提供多種鬧鐘音與俐落的鬧鐘設定畫面。',
    'kitsnyang.meta.title': '키츠냥 - 讓早晨稍微輕鬆一點的鬧鐘',
    'kitsnyang.hero.eyebrow': '免費鬧鐘應用 / 無廣告',
    'kitsnyang.hero.line': '讓起床稍微輕鬆一點的晨間鬧鐘。',
    'kitsnyang.proof.aria': '키츠냥 的主要特色',
    'kitsnyang.proof.free': '免費',
    'kitsnyang.proof.noAds': '無廣告',
    'kitsnyang.proof.sounds': '多種鬧鐘音',
    'kitsnyang.heroStage.aria': '키츠냥 應用畫面預覽',
    'kitsnyang.icon.alt': '키츠냥 應用圖示',
    'kitsnyang.phone.list.aria': '鬧鐘列表畫面範例',
    'kitsnyang.phone.sound.aria': '鬧鐘音選擇畫面範例',
    'kitsnyang.alarm.daily': '每天',
    'kitsnyang.alarm.weekdays': '平日',
    'kitsnyang.alarm.weekend': '週末',
    'kitsnyang.sound.label': '鬧鐘音',
    'kitsnyang.sound.featured': '巨濟海風',
    'kitsnyang.sound.caption': '藍色海風',
    'kitsnyang.statement.eyebrow': '沒有雜訊',
    'kitsnyang.statement.title': '只留下需要的東西。',
    'kitsnyang.statement.free': '免費',
    'kitsnyang.statement.noAds': '無廣告',
    'kitsnyang.statement.music': '多首音樂',
    'kitsnyang.statement.morning': '為早晨而做',
    'kitsnyang.showcase.eyebrow': '四個畫面',
    'kitsnyang.showcase.title': '四個畫面就夠了。',
    'kitsnyang.showcase.body': '選時間、選顏色、選聲音，早上關掉就結束。',
    'kitsnyang.showcase.aria': '키츠냥 主要四個畫面',
    'kitsnyang.screen.list.title': '鬧鐘列表',
    'kitsnyang.screen.list.body': '只讓開啟的鬧鐘清楚顯示。',
    'kitsnyang.screen.time.title': '設定時間',
    'kitsnyang.screen.time.body': '轉輪輕巧又精準。',
    'kitsnyang.screen.sound.title': '鬧鐘音',
    'kitsnyang.sound.wizard': '破咒黎明',
    'kitsnyang.sound.orum': '小丘風，起來吧',
    'kitsnyang.sound.orum.poem': '沿著濟州小丘路走，\n煩惱也像風一樣變輕。',
    'kitsnyang.sound.orum.highlight': '小丘路',
    'kitsnyang.sound.today': '今天亮了',
    'kitsnyang.sound.today.poem': '叮叮，睜開眼。\n今天已經在等你。',
    'kitsnyang.sound.today.highlight': '睜開眼',
    'kitsnyang.sound.jeju': '濟州橘子啵啵',
    'kitsnyang.sound.jeju.poem': '黃色陽光啵地綻開，\n心情也變得酸甜。',
    'kitsnyang.sound.jeju.highlight': '啵',
    'kitsnyang.sound.stayBlue': '駛向霓虹之海',
    'kitsnyang.sound.stayBlue.poem': '即使融進霓虹之海，\n藍色餘韻仍沒有散去。',
    'kitsnyang.sound.stayBlue.highlight': '藍色餘韻',
    'kitsnyang.sound.dawn': '黎明序曲',
    'kitsnyang.screen.dismiss.title': '解除鬧鐘',
    'kitsnyang.screen.dismiss.action': '關閉',
    'kitsnyang.screen.dismiss.body': '起床時一眼就能看懂。',
    'kitsnyang.sounds.eyebrow': '鬧鐘音',
    'kitsnyang.sounds.title': '每種心情都有不同早晨。',
    'kitsnyang.sounds.body': '按照應用程式中的前幾首順序，直接短暫試聽。',
    'kitsnyang.sounds.aria': '代表鬧鐘音播放器',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.paradise.poem': '先把腦袋放空，\n現在只管跳 ParaPara。',
    'kitsnyang.sound.paradise.highlight': 'ParaPara',
    'kitsnyang.sound.geoje': '巨濟海風',
    'kitsnyang.sound.geoje.poem': '藍色海風，\n從窗縫悄悄溜進來。',
    'kitsnyang.sound.geoje.highlight': '藍色海風',
    'kitsnyang.sound.ventanas': '閃亮的海窗',
    'kitsnyang.sound.ventanas.poem': '窗像海上的星星一樣發亮，\n城市燈火也開始跳舞。',
    'kitsnyang.sound.ventanas.highlight': '海上的星星',
    'kitsnyang.sound.infinite': '無盡迴廊',
    'kitsnyang.player.eyebrow': '正在試聽',
    'kitsnyang.player.ready': '點選曲目即可播放。',
    'kitsnyang.player.playing': '播放中',
    'kitsnyang.player.paused': '已暫停',
    'kitsnyang.player.ended': '想再聽一次，請按播放。',
    'kitsnyang.player.play': '播放',
    'kitsnyang.player.pause': '暫停',
    'kitsnyang.player.error': '無法播放此曲目。',
    'kitsnyang.closing.eyebrow': '溫柔醒來',
    'kitsnyang.closing.title': '起床這件事<br />也可以有點可愛。',
    'kitsnyang.closing.body': '키츠냥 免費、無廣告，並讓你選擇為早晨準備的聲音。',
  },
  vi: {
    'common.appName': 'Kitsnyang',
    'common.header.aria': 'Điều hướng chính',
    'common.home.aria': 'Trang chủ skyepodium',
    'common.nav.aria': 'Trang',
    'common.language.aria': 'Chọn ngôn ngữ',
    'common.language.ko': 'Tiếng Hàn',
    'common.language.en': 'Tiếng Anh',
    'common.language.ja': 'Tiếng Nhật',
    'common.language.zh': 'Tiếng Trung giản thể',
    'common.language.zhTW': 'Tiếng Trung phồn thể',
    'common.language.vi': 'Tiếng Việt',
    'common.language.es': 'Tiếng Tây Ban Nha',
    'common.language.fr': 'Tiếng Pháp',
    'home.meta.description': 'Trang quảng bá tĩnh giới thiệu dự án và dịch vụ của skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Dịch vụ nhỏ, tương tác rõ ràng.',
    'home.hero.title': 'Làm nhỏ gọn,<br />trau chuốt để dùng lâu.',
    'home.hero.lead':
      'Tôi xây dựng và hoàn thiện ứng dụng, công cụ và những dịch vụ số nhỏ. Hiện tại tôi đang chỉnh trang <a href="./kitsnyang.html">키츠냥</a>, một ứng dụng báo thức buổi sáng.',
    'home.hero.cta': 'Xem 키츠냥',
    'home.actions.aria': 'Dự án nổi bật',
    'home.project.body': 'Miễn phí, không quảng cáo, nhiều âm báo. Một chiếc báo thức giúp buổi sáng dễ chịu hơn một chút.',
    'home.project.linkAria': 'Đi tới trang giới thiệu 키츠냥',
    'kitsnyang.meta.description':
      '키츠냥 là ứng dụng báo thức buổi sáng miễn phí, không quảng cáo, có nhiều âm báo và màn hình cài đặt vui mắt.',
    'kitsnyang.meta.title': '키츠냥 - Báo thức giúp buổi sáng dễ chịu hơn',
    'kitsnyang.hero.eyebrow': 'Ứng dụng báo thức miễn phí / không quảng cáo',
    'kitsnyang.hero.line': 'Báo thức buổi sáng giúp việc thức dậy dễ chịu hơn một chút.',
    'kitsnyang.proof.aria': 'Tính năng chính của 키츠냥',
    'kitsnyang.proof.free': 'Miễn phí',
    'kitsnyang.proof.noAds': 'Không quảng cáo',
    'kitsnyang.proof.sounds': 'Nhiều âm báo',
    'kitsnyang.heroStage.aria': 'Bản xem trước màn hình ứng dụng 키츠냥',
    'kitsnyang.icon.alt': 'Biểu tượng ứng dụng 키츠냥',
    'kitsnyang.phone.list.aria': 'Ví dụ màn hình danh sách báo thức',
    'kitsnyang.phone.sound.aria': 'Ví dụ màn hình chọn âm báo',
    'kitsnyang.alarm.daily': 'Hằng ngày',
    'kitsnyang.alarm.weekdays': 'Ngày thường',
    'kitsnyang.alarm.weekend': 'Cuối tuần',
    'kitsnyang.sound.label': 'Âm báo',
    'kitsnyang.sound.featured': 'Gió biển Geoje',
    'kitsnyang.sound.caption': 'Mùi biển xanh',
    'kitsnyang.statement.eyebrow': 'Không nhiễu',
    'kitsnyang.statement.title': 'Chỉ giữ lại những gì cần thiết.',
    'kitsnyang.statement.free': 'Miễn phí',
    'kitsnyang.statement.noAds': 'Không quảng cáo',
    'kitsnyang.statement.music': 'Nhiều bản nhạc',
    'kitsnyang.statement.morning': 'Dành cho buổi sáng',
    'kitsnyang.showcase.eyebrow': 'Bốn màn hình',
    'kitsnyang.showcase.title': 'Bốn màn hình là đủ.',
    'kitsnyang.showcase.body': 'Chọn giờ, chọn màu, chọn âm thanh, rồi tắt vào buổi sáng.',
    'kitsnyang.showcase.aria': 'Bốn màn hình chính của 키츠냥',
    'kitsnyang.screen.list.title': 'Danh sách báo thức',
    'kitsnyang.screen.list.body': 'Chỉ báo thức đang bật được làm nổi bật.',
    'kitsnyang.screen.time.title': 'Đặt giờ',
    'kitsnyang.screen.time.body': 'Vòng chọn nhẹ và chính xác.',
    'kitsnyang.screen.sound.title': 'Âm báo',
    'kitsnyang.sound.wizard': 'Bình minh giải chú',
    'kitsnyang.sound.orum': 'Gió oreum bay lên',
    'kitsnyang.sound.orum.poem': 'Trên lối oreum ở Jeju,\nmuộn phiền nhẹ đi theo gió.',
    'kitsnyang.sound.orum.highlight': 'oreum',
    'kitsnyang.sound.today': 'Ngày bật sáng',
    'kitsnyang.sound.today.poem': 'Ding ding, mở mắt ra.\nNgày hôm nay đã đợi sẵn.',
    'kitsnyang.sound.today.highlight': 'mở mắt',
    'kitsnyang.sound.jeju': 'Quýt Jeju tok tok',
    'kitsnyang.sound.jeju.poem': 'Nắng vàng bật tok,\ntâm trạng cũng chua ngọt vui lên.',
    'kitsnyang.sound.jeju.highlight': 'tok',
    'kitsnyang.sound.stayBlue': 'Ra biển neon',
    'kitsnyang.sound.stayBlue.poem': 'Dẫu tan vào biển neon,\ndư âm xanh vẫn còn ở lại.',
    'kitsnyang.sound.stayBlue.highlight': 'dư âm xanh',
    'kitsnyang.sound.dawn': 'Khúc dạo bình minh',
    'kitsnyang.screen.dismiss.title': 'Tắt báo thức',
    'kitsnyang.screen.dismiss.action': 'Tắt',
    'kitsnyang.screen.dismiss.body': 'Vừa mở mắt là hiểu ngay.',
    'kitsnyang.sounds.eyebrow': 'Âm báo',
    'kitsnyang.sounds.title': 'Mỗi tâm trạng là một buổi sáng khác.',
    'kitsnyang.sounds.body': 'Nghe thử nhanh các bài đầu tiên theo đúng thứ tự trong ứng dụng.',
    'kitsnyang.sounds.aria': 'Trình phát âm báo tiêu biểu',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.paradise.poem': 'Tạm gác mọi suy nghĩ.\nGiờ thì nhảy para para thôi.',
    'kitsnyang.sound.paradise.highlight': 'para para',
    'kitsnyang.sound.geoje': 'Gió biển Geoje',
    'kitsnyang.sound.geoje.poem': 'Mùi biển xanh\nlen qua khe cửa sổ.',
    'kitsnyang.sound.geoje.highlight': 'biển xanh',
    'kitsnyang.sound.ventanas': 'Những ô cửa biển lấp lánh',
    'kitsnyang.sound.ventanas.poem': 'Những ô cửa sáng như sao trên biển,\nrồi ánh phố bắt đầu nhảy múa.',
    'kitsnyang.sound.ventanas.highlight': 'sao trên biển',
    'kitsnyang.sound.infinite': 'Hành lang vô tận',
    'kitsnyang.player.eyebrow': 'Đang nghe thử',
    'kitsnyang.player.ready': 'Chạm vào một bài để phát.',
    'kitsnyang.player.playing': 'Đang phát',
    'kitsnyang.player.paused': 'Đã tạm dừng',
    'kitsnyang.player.ended': 'Nhấn phát để nghe lại.',
    'kitsnyang.player.play': 'Phát',
    'kitsnyang.player.pause': 'Tạm dừng',
    'kitsnyang.player.error': 'Không thể phát bài này.',
    'kitsnyang.closing.eyebrow': 'Thức dậy nhẹ nhàng',
    'kitsnyang.closing.title': 'Ngay cả việc thức dậy<br />cũng có thể đáng yêu hơn một chút.',
    'kitsnyang.closing.body': '키츠냥 miễn phí, không có quảng cáo và cho bạn chọn âm thanh dành cho buổi sáng.',
  },
  es: {
    'common.appName': 'Kitsnyang',
    'common.header.aria': 'Navegación principal',
    'common.home.aria': 'Inicio de skyepodium',
    'common.nav.aria': 'Páginas',
    'common.language.aria': 'Elegir idioma',
    'common.language.ko': 'Coreano',
    'common.language.en': 'Inglés',
    'common.language.ja': 'Japonés',
    'common.language.zh': 'Chino simplificado',
    'common.language.zhTW': 'Chino tradicional',
    'common.language.vi': 'Vietnamita',
    'common.language.es': 'Español',
    'common.language.fr': 'Francés',
    'home.meta.description': 'Sitio promocional estático para los proyectos y servicios de skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Servicios pequeños, interacciones nítidas.',
    'home.hero.title': 'Servicios pequeños,<br />pulidos para durar.',
    'home.hero.lead':
      'Construyo y pulo apps, herramientas y pequeños servicios digitales. Ahora estoy dando forma a <a href="./kitsnyang.html">키츠냥</a>, una app de alarma matinal.',
    'home.hero.cta': 'Ver 키츠냥',
    'home.actions.aria': 'Trabajo destacado',
    'home.project.body': 'Gratis, sin anuncios, con varios sonidos. Una alarma que hace las mañanas un poco más amables.',
    'home.project.linkAria': 'Ir a la página de 키츠냥',
    'kitsnyang.meta.description':
      '키츠냥 es una app de alarma matinal gratuita y sin anuncios, con varios sonidos y una pantalla de configuración agradable.',
    'kitsnyang.meta.title': '키츠냥 - Una alarma matinal más amable',
    'kitsnyang.hero.eyebrow': 'App de alarma gratis / sin anuncios',
    'kitsnyang.hero.line': 'Una alarma matinal que hace despertar un poco más fácil.',
    'kitsnyang.proof.aria': 'Funciones principales de 키츠냥',
    'kitsnyang.proof.free': 'Gratis',
    'kitsnyang.proof.noAds': 'Sin anuncios',
    'kitsnyang.proof.sounds': 'Muchos sonidos',
    'kitsnyang.heroStage.aria': 'Vista previa de las pantallas de 키츠냥',
    'kitsnyang.icon.alt': 'Icono de la app 키츠냥',
    'kitsnyang.phone.list.aria': 'Ejemplo de pantalla de lista de alarmas',
    'kitsnyang.phone.sound.aria': 'Ejemplo de pantalla de selección de sonido',
    'kitsnyang.alarm.daily': 'Diario',
    'kitsnyang.alarm.weekdays': 'Laborables',
    'kitsnyang.alarm.weekend': 'Fin de semana',
    'kitsnyang.sound.label': 'Sonido',
    'kitsnyang.sound.featured': 'Brisa de Geoje',
    'kitsnyang.sound.caption': 'Azul de sal',
    'kitsnyang.statement.eyebrow': 'Sin ruido',
    'kitsnyang.statement.title': 'Solo lo necesario.',
    'kitsnyang.statement.free': 'Gratis',
    'kitsnyang.statement.noAds': 'Sin anuncios',
    'kitsnyang.statement.music': 'Varios temas',
    'kitsnyang.statement.morning': 'Para la mañana',
    'kitsnyang.showcase.eyebrow': 'Cuatro pantallas',
    'kitsnyang.showcase.title': 'Cuatro pantallas bastan.',
    'kitsnyang.showcase.body': 'Elige la hora, el color y el sonido, y apágala por la mañana.',
    'kitsnyang.showcase.aria': 'Cuatro pantallas principales de 키츠냥',
    'kitsnyang.screen.list.title': 'Lista de alarmas',
    'kitsnyang.screen.list.body': 'Solo destacan las alarmas activas.',
    'kitsnyang.screen.time.title': 'Ajustar hora',
    'kitsnyang.screen.time.body': 'La rueda es ligera y precisa.',
    'kitsnyang.screen.sound.title': 'Sonidos',
    'kitsnyang.sound.wizard': 'Amanecer del conjuro',
    'kitsnyang.sound.orum': 'Brisa de orum, arriba',
    'kitsnyang.sound.orum.poem': 'Por un sendero orum de Jeju,\nlas preocupaciones se aligeran con el viento.',
    'kitsnyang.sound.orum.highlight': 'orum',
    'kitsnyang.sound.today': 'Se enciende el día',
    'kitsnyang.sound.today.poem': 'Ding ding. Abre los ojos.\nEl día ya te está esperando.',
    'kitsnyang.sound.today.highlight': 'Abre los ojos',
    'kitsnyang.sound.jeju': 'Mandarina Jeju tok tok',
    'kitsnyang.sound.jeju.poem': 'El sol dorado estalla en tok,\ny el ánimo se vuelve agridulce.',
    'kitsnyang.sound.jeju.highlight': 'tok',
    'kitsnyang.sound.stayBlue': 'Al mar de neón',
    'kitsnyang.sound.stayBlue.poem': 'Aunque se disuelvan en neón,\nel resplandor azul se queda.',
    'kitsnyang.sound.stayBlue.highlight': 'resplandor azul',
    'kitsnyang.sound.dawn': 'Obertura del alba',
    'kitsnyang.screen.dismiss.title': 'Apagar alarma',
    'kitsnyang.screen.dismiss.action': 'Apagar',
    'kitsnyang.screen.dismiss.body': 'Claro de un vistazo al despertar.',
    'kitsnyang.sounds.eyebrow': 'Sonidos',
    'kitsnyang.sounds.title': 'Una mañana distinta para cada ánimo.',
    'kitsnyang.sounds.body': 'Escucha las primeras pistas en el mismo orden de la app.',
    'kitsnyang.sounds.aria': 'Reproductor de sonidos destacados',
    'kitsnyang.sound.paradise': 'Paraparaíso',
    'kitsnyang.sound.paradise.poem': 'Deja la mente en pausa.\nAhora toca bailar para para.',
    'kitsnyang.sound.paradise.highlight': 'para para',
    'kitsnyang.sound.geoje': 'Brisa de Geoje',
    'kitsnyang.sound.geoje.poem': 'Una brisa azul de sal\nse cuela por la ventana.',
    'kitsnyang.sound.geoje.highlight': 'azul de sal',
    'kitsnyang.sound.ventanas': 'Ventanas marinas brillantes',
    'kitsnyang.sound.ventanas.poem': 'Las ventanas brillan como estrellas sobre el mar,\ny la ciudad empieza a bailar.',
    'kitsnyang.sound.ventanas.highlight': 'estrellas sobre el mar',
    'kitsnyang.sound.infinite': 'Pasillo infinito',
    'kitsnyang.player.eyebrow': 'Vista previa',
    'kitsnyang.player.ready': 'Toca una pista para reproducirla.',
    'kitsnyang.player.playing': 'Reproduciendo',
    'kitsnyang.player.paused': 'En pausa',
    'kitsnyang.player.ended': 'Pulsa reproducir para escucharla otra vez.',
    'kitsnyang.player.play': 'Reproducir',
    'kitsnyang.player.pause': 'Pausar',
    'kitsnyang.player.error': 'No se puede reproducir esta pista.',
    'kitsnyang.closing.eyebrow': 'Despertar suave',
    'kitsnyang.closing.title': 'Incluso despertar<br />puede ser un poco adorable.',
    'kitsnyang.closing.body': '키츠냥 es gratis, no tiene anuncios y te deja elegir sonidos pensados para la mañana.',
  },
  fr: {
    'common.appName': 'Kitsnyang',
    'common.header.aria': 'Navigation principale',
    'common.home.aria': 'Accueil skyepodium',
    'common.nav.aria': 'Pages',
    'common.language.aria': 'Choisir la langue',
    'common.language.ko': 'Coréen',
    'common.language.en': 'Anglais',
    'common.language.ja': 'Japonais',
    'common.language.zh': 'Chinois simplifié',
    'common.language.zhTW': 'Chinois traditionnel',
    'common.language.vi': 'Vietnamien',
    'common.language.es': 'Espagnol',
    'common.language.fr': 'Français',
    'home.meta.description': 'Site promotionnel statique pour les projets et services de skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Petits services, interactions nettes.',
    'home.hero.title': 'Des services simples,<br />polis pour durer.',
    'home.hero.lead':
      'Je crée et peaufine des apps, des outils et de petits services numériques. En ce moment, je façonne <a href="./kitsnyang.html">키츠냥</a>, une app de réveil matinal.',
    'home.hero.cta': 'Voir 키츠냥',
    'home.actions.aria': 'Projet mis en avant',
    'home.project.body': 'Gratuit, sans publicité, avec plusieurs sons. Une alarme qui rend les matins un peu plus doux.',
    'home.project.linkAria': 'Aller à la page de 키츠냥',
    'kitsnyang.meta.description':
      '키츠냥 est une app de réveil matinal gratuite et sans publicité, avec plusieurs sons et un écran de réglage agréable.',
    'kitsnyang.meta.title': '키츠냥 - Une alarme matinale plus douce',
    'kitsnyang.hero.eyebrow': 'App de réveil gratuite / sans publicité',
    'kitsnyang.hero.line': 'Une alarme matinale qui rend le réveil un peu plus facile.',
    'kitsnyang.proof.aria': 'Fonctions clés de 키츠냥',
    'kitsnyang.proof.free': 'Gratuit',
    'kitsnyang.proof.noAds': 'Sans pub',
    'kitsnyang.proof.sounds': 'Plusieurs sons',
    'kitsnyang.heroStage.aria': 'Aperçu des écrans de 키츠냥',
    'kitsnyang.icon.alt': 'Icône de l’app 키츠냥',
    'kitsnyang.phone.list.aria': 'Exemple d’écran de liste d’alarmes',
    'kitsnyang.phone.sound.aria': 'Exemple d’écran de choix du son',
    'kitsnyang.alarm.daily': 'Tous les jours',
    'kitsnyang.alarm.weekdays': 'Semaine',
    'kitsnyang.alarm.weekend': 'Week-end',
    'kitsnyang.sound.label': 'Son',
    'kitsnyang.sound.featured': 'Brise de Geoje',
    'kitsnyang.sound.caption': 'Brise bleue',
    'kitsnyang.statement.eyebrow': 'Sans bruit',
    'kitsnyang.statement.title': 'Seulement l’essentiel.',
    'kitsnyang.statement.free': 'Gratuit',
    'kitsnyang.statement.noAds': 'Sans pub',
    'kitsnyang.statement.music': 'Plusieurs pistes',
    'kitsnyang.statement.morning': 'Pour le matin',
    'kitsnyang.showcase.eyebrow': 'Quatre écrans',
    'kitsnyang.showcase.title': 'Quatre écrans suffisent.',
    'kitsnyang.showcase.body': 'Choisis l’heure, la couleur, le son, puis arrête l’alarme le matin.',
    'kitsnyang.showcase.aria': 'Quatre écrans principaux de 키츠냥',
    'kitsnyang.screen.list.title': 'Liste d’alarmes',
    'kitsnyang.screen.list.body': 'Seules les alarmes actives ressortent.',
    'kitsnyang.screen.time.title': 'Régler l’heure',
    'kitsnyang.screen.time.body': 'La roue reste légère et précise.',
    'kitsnyang.screen.sound.title': 'Sons',
    'kitsnyang.sound.wizard': 'Aube du sort brisé',
    'kitsnyang.sound.orum': 'Brise d’oreum, monte',
    'kitsnyang.sound.orum.poem': 'Sur un sentier d’oreum à Jeju,\nles soucis deviennent légers comme le vent.',
    'kitsnyang.sound.orum.highlight': 'oreum',
    'kitsnyang.sound.today': 'Le jour s’allume',
    'kitsnyang.sound.today.poem': 'Ding ding. Ouvre les yeux.\nLe jour t’attend déjà.',
    'kitsnyang.sound.today.highlight': 'Ouvre les yeux',
    'kitsnyang.sound.jeju': 'Mandarine de Jeju tok tok',
    'kitsnyang.sound.jeju.poem': 'Le soleil doré éclate en tok,\net l’humeur devient douce-acidulée.',
    'kitsnyang.sound.jeju.highlight': 'tok',
    'kitsnyang.sound.stayBlue': 'Vers la mer de néon',
    'kitsnyang.sound.stayBlue.poem': 'Même fondu dans le néon,\nle sillage bleu demeure.',
    'kitsnyang.sound.stayBlue.highlight': 'sillage bleu',
    'kitsnyang.sound.dawn': 'Ouverture de l’aube',
    'kitsnyang.screen.dismiss.title': 'Arrêter l’alarme',
    'kitsnyang.screen.dismiss.action': 'Arrêter',
    'kitsnyang.screen.dismiss.body': 'Clair d’un coup d’œil au réveil.',
    'kitsnyang.sounds.eyebrow': 'Sons',
    'kitsnyang.sounds.title': 'Un matin différent selon l’humeur.',
    'kitsnyang.sounds.body': 'Écoute les premières pistes dans le même ordre que l’app.',
    'kitsnyang.sounds.aria': 'Lecteur des sons mis en avant',
    'kitsnyang.sound.paradise': 'Paraparadis',
    'kitsnyang.sound.paradise.poem': 'Pose les pensées une minute.\nC’est l’heure du para para.',
    'kitsnyang.sound.paradise.highlight': 'para para',
    'kitsnyang.sound.geoje': 'Brise de Geoje',
    'kitsnyang.sound.geoje.poem': 'Une brise bleue et salée\nse glisse par la fenêtre.',
    'kitsnyang.sound.geoje.highlight': 'bleue',
    'kitsnyang.sound.ventanas': 'Fenêtres marines brillantes',
    'kitsnyang.sound.ventanas.poem': 'Les fenêtres brillent comme des étoiles sur la mer,\net les lumières de la ville commencent à danser.',
    'kitsnyang.sound.ventanas.highlight': 'étoiles sur la mer',
    'kitsnyang.sound.infinite': 'Couloir sans fin',
    'kitsnyang.player.eyebrow': 'Extrait en cours',
    'kitsnyang.player.ready': 'Touchez une piste pour la lire.',
    'kitsnyang.player.playing': 'Lecture en cours',
    'kitsnyang.player.paused': 'En pause',
    'kitsnyang.player.ended': 'Appuyez sur lecture pour l’écouter encore.',
    'kitsnyang.player.play': 'Lire',
    'kitsnyang.player.pause': 'Pause',
    'kitsnyang.player.error': 'Impossible de lire cette piste.',
    'kitsnyang.closing.eyebrow': 'Se réveiller en douceur',
    'kitsnyang.closing.title': 'Même se réveiller<br />peut devenir un peu mignon.',
    'kitsnyang.closing.body': '키츠냥 est gratuit, sans publicité, et te laisse choisir des sons pensés pour le matin.',
  },
};

const PRIVACY_TRANSLATIONS = {
  ko: {
    'common.privacy': '개인정보',
    'common.privacyLong': '개인정보 처리방침',
    'privacy.meta.description':
      '키츠냥은 개인정보를 수집하거나 추적하지 않습니다. 알람 설정과 복구용 상태 데이터는 기기 내에만 저장됩니다.',
    'privacy.meta.title': '키츠냥 개인정보 처리방침',
    'privacy.hero.eyebrow': '개인정보 처리방침',
    'privacy.hero.title': '키츠냥은 개인정보를 수집하지 않습니다.',
    'privacy.hero.lead': '알람 시간, 요일, 알림음, 알람 복구용 상태 데이터는 사용자의 기기 안에만 저장됩니다.',
    'privacy.summary.aria': '개인정보 요약',
    'privacy.summary.collect.title': '수집 없음',
    'privacy.summary.collect.body': '이름, 이메일, 위치, 연락처, 기기 식별자를 수집하지 않습니다.',
    'privacy.summary.local.title': '기기 내 저장',
    'privacy.summary.local.body': '알람 설정 데이터는 외부 서버로 전송되지 않습니다.',
    'privacy.summary.thirdParty.title': '추적 도구 없음',
    'privacy.summary.thirdParty.body': '광고 SDK, 분석 SDK, 제3자 추적 도구를 사용하지 않습니다.',
    'privacy.policy.title': '키츠냥 개인정보 처리방침',
    'privacy.collection.title': '수집하는 개인정보',
    'privacy.collection.body':
      '키츠냥은 이름, 이메일, 위치, 연락처, 기기 식별자 등 개인을 식별할 수 있는 정보를 수집하지 않습니다.',
    'privacy.local.title': '기기 내 저장 데이터',
    'privacy.local.body':
      '키츠냥은 알람 기능을 제공하고 앱을 안정적으로 복구하기 위해 아래 데이터를 기기 내 저장소에 저장할 수 있습니다.',
    'privacy.local.item.alarm': '알람 시간, 반복 요일, 알림음, 색상, 켜짐/꺼짐 상태',
    'privacy.local.item.preference': '테마와 앱 표시 같은 사용자가 선택한 설정',
    'privacy.local.item.recovery': '알람 울림, 해제, 앱 재시작 후 복구에 필요한 로컬 상태 기록',
    'privacy.permissions.title': '권한 사용 목적',
    'privacy.permissions.body': '키츠냥이 요청하는 권한은 알람을 예약하고 울리기 위한 목적에만 사용됩니다.',
    'privacy.permissions.item.notification': '알림 권한: 설정한 시간에 알람을 표시하고 울리기 위해 사용합니다.',
    'privacy.permissions.item.alarm':
      '정확한 알람 권한: 기기 잠금 상태나 절전 상태에서도 예약한 시간에 알람을 울리기 위해 사용합니다.',
    'privacy.permissions.item.sound': '소리와 진동: 선택한 알림음과 진동으로 알람을 알려주기 위해 사용합니다.',
    'privacy.sharing.title': '외부 전송 및 제3자 제공',
    'privacy.sharing.body': '키츠냥은 저장된 데이터를 외부 서버로 전송하거나 제3자에게 제공하지 않습니다.',
    'privacy.ads.title': '광고 및 분석 도구',
    'privacy.ads.body': '키츠냥은 광고 SDK, 분석 SDK, 제3자 추적 도구를 사용하지 않습니다.',
    'privacy.delete.title': '데이터 삭제',
    'privacy.delete.body': '기기 내 저장 데이터는 앱 삭제 시 함께 삭제됩니다.',
    'privacy.retention.title': '보관 기간',
    'privacy.retention.body': '기기 내 저장 데이터는 사용자가 알람을 삭제하거나 앱을 삭제할 때까지 기기 안에 보관됩니다.',
    'privacy.children.title': '아동 개인정보',
    'privacy.children.body': '키츠냥은 아동을 포함한 모든 사용자에게서 개인정보를 의도적으로 수집하지 않습니다.',
    'privacy.changes.title': '처리방침 변경',
    'privacy.changes.body': '개인정보 처리 방식이 바뀌면 이 페이지의 시행일과 내용을 업데이트합니다.',
    'privacy.contact.title': '문의',
    'privacy.contact.body': '개인정보 처리방침에 관한 문의는 이메일로 보내 주세요.',
    'privacy.updated': '시행일: 2026년 6월 7일',
    'privacy.backCta': '키츠냥 소개로 돌아가기',
  },
  en: {
    'common.privacy': 'Privacy',
    'common.privacyLong': 'Privacy Policy',
    'privacy.meta.description':
      'Kitsnyang does not collect or track personal information. Alarm settings and recovery state stay on your device.',
    'privacy.meta.title': 'Kitsnyang Privacy Policy',
    'privacy.hero.eyebrow': 'Privacy Policy',
    'privacy.hero.title': 'Kitsnyang does not collect personal information.',
    'privacy.hero.lead': 'Alarm time, repeat days, alarm sounds, and recovery state stay on your device.',
    'privacy.summary.aria': 'Privacy summary',
    'privacy.summary.collect.title': 'No collection',
    'privacy.summary.collect.body': 'We do not collect names, email addresses, location, contacts, or device IDs.',
    'privacy.summary.local.title': 'Stored on device',
    'privacy.summary.local.body': 'Alarm settings are not sent to external servers.',
    'privacy.summary.thirdParty.title': 'No tracking tools',
    'privacy.summary.thirdParty.body': 'We do not use ad SDKs, analytics SDKs, or third-party tracking tools.',
    'privacy.policy.title': 'Kitsnyang Privacy Policy',
    'privacy.collection.title': 'Personal information collected',
    'privacy.collection.body':
      'Kitsnyang does not collect information that can identify you, such as name, email, location, contacts, or device identifiers.',
    'privacy.local.title': 'Data stored on your device',
    'privacy.local.body':
      'Kitsnyang may store the following data on your device to provide alarms and recover the app reliably.',
    'privacy.local.item.alarm': 'Alarm time, repeat days, alarm sound, color, and on/off state',
    'privacy.local.item.preference': 'User-selected settings such as theme and app display preferences',
    'privacy.local.item.recovery': 'Local state records needed for alarm ringing, dismissal, and restart recovery',
    'privacy.permissions.title': 'How permissions are used',
    'privacy.permissions.body': 'Permissions requested by Kitsnyang are used only to schedule and ring alarms.',
    'privacy.permissions.item.notification': 'Notifications: used to show and ring alarms at the time you set.',
    'privacy.permissions.item.alarm':
      'Exact alarms: used to ring alarms at the scheduled time while the device is locked or conserving power.',
    'privacy.permissions.item.sound': 'Sound and vibration: used to alert you with the selected alarm sound and vibration.',
    'privacy.sharing.title': 'External transfer and third-party sharing',
    'privacy.sharing.body': 'Kitsnyang does not send stored data to external servers or share it with third parties.',
    'privacy.ads.title': 'Ads and analytics',
    'privacy.ads.body': 'Kitsnyang does not use ad SDKs, analytics SDKs, or third-party tracking tools.',
    'privacy.delete.title': 'Deleting data',
    'privacy.delete.body': 'Data stored on your device is deleted when you delete the app.',
    'privacy.retention.title': 'Retention period',
    'privacy.retention.body':
      'Data stored on your device remains there until you delete the alarm data or delete the app.',
    'privacy.children.title': 'Children’s privacy',
    'privacy.children.body': 'Kitsnyang does not knowingly collect personal information from any user, including children.',
    'privacy.changes.title': 'Changes to this policy',
    'privacy.changes.body':
      'If Kitsnyang’s data handling practices change, we will update the effective date and the content of this page.',
    'privacy.contact.title': 'Contact',
    'privacy.contact.body': 'For questions about this Privacy Policy, please email us.',
    'privacy.updated': 'Effective date: June 7, 2026',
    'privacy.backCta': 'Back to Kitsnyang',
  },
  ja: {
    'common.privacy': 'プライバシー',
    'common.privacyLong': 'プライバシーポリシー',
    'privacy.meta.description':
      'キツニャンは個人情報を収集したり外部へ送信したりしません。アラーム設定は端末内にのみ保存されます。',
    'privacy.meta.title': 'キツニャン プライバシーポリシー',
    'privacy.hero.eyebrow': 'プライバシーポリシー',
    'privacy.hero.title': 'キツニャンは個人情報を収集しません。',
    'privacy.hero.lead': 'アラーム時刻、曜日、通知音などの設定はユーザーの端末内にのみ保存されます。',
    'privacy.summary.aria': 'プライバシー概要',
    'privacy.summary.collect.title': '収集なし',
    'privacy.summary.collect.body': '名前、メールアドレス、位置情報、連絡先、端末IDを収集しません。',
    'privacy.summary.local.title': '端末内に保存',
    'privacy.summary.local.body': 'アラーム設定データは外部サーバーへ送信されません。',
    'privacy.summary.thirdParty.title': '追跡ツールなし',
    'privacy.summary.thirdParty.body': '広告SDK、分析SDK、第三者の追跡ツールは使用しません。',
    'privacy.policy.title': 'キツニャン プライバシーポリシー',
    'privacy.collection.title': '収集する個人情報',
    'privacy.collection.body':
      'キツニャンは、名前、メールアドレス、位置情報、連絡先、端末識別子など、個人を識別できる情報を収集しません。',
    'privacy.local.title': '端末内に保存されるデータ',
    'privacy.local.body': 'アラーム時刻、曜日、通知音、色などのアプリ設定は、ユーザーの端末内にのみ保存されます。',
    'privacy.sharing.title': '外部送信および第三者提供',
    'privacy.sharing.body': 'キツニャンは保存されたデータを外部サーバーへ送信したり、第三者へ提供したりしません。',
    'privacy.ads.title': '広告および分析ツール',
    'privacy.ads.body': 'キツニャンは広告SDK、分析SDK、第三者の追跡ツールを使用しません。',
    'privacy.delete.title': 'データの削除',
    'privacy.delete.body': '端末内に保存されたデータは、アプリを削除すると一緒に削除されます。',
    'privacy.contact.title': 'お問い合わせ',
    'privacy.contact.body': 'このプライバシーポリシーに関するお問い合わせはメールでご連絡ください。',
    'privacy.updated': '施行日: 2026年6月7日',
    'privacy.backCta': 'キツニャン紹介へ戻る',
  },
  zh: {
    'common.privacy': '隐私',
    'common.privacyLong': '隐私政策',
    'privacy.meta.description': '奇茨喵不会收集或向外部传输个人信息。闹钟设置数据只保存在设备内。',
    'privacy.meta.title': '奇茨喵隐私政策',
    'privacy.hero.eyebrow': '隐私政策',
    'privacy.hero.title': '奇茨喵不会收集个人信息。',
    'privacy.hero.lead': '闹钟时间、重复日期和铃声等设置只保存在用户设备内。',
    'privacy.summary.aria': '隐私摘要',
    'privacy.summary.collect.title': '不收集',
    'privacy.summary.collect.body': '我们不会收集姓名、邮箱、位置、联系人或设备 ID。',
    'privacy.summary.local.title': '设备内保存',
    'privacy.summary.local.body': '闹钟设置数据不会发送到外部服务器。',
    'privacy.summary.thirdParty.title': '无追踪工具',
    'privacy.summary.thirdParty.body': '我们不使用广告 SDK、分析 SDK 或第三方追踪工具。',
    'privacy.policy.title': '奇茨喵隐私政策',
    'privacy.collection.title': '收集的个人信息',
    'privacy.collection.body': '奇茨喵不会收集姓名、邮箱、位置、联系人、设备标识符等可识别个人的信息。',
    'privacy.local.title': '设备内保存的数据',
    'privacy.local.body': '闹钟时间、重复日期、铃声、颜色等应用设置只保存在用户设备内。',
    'privacy.sharing.title': '外部传输和第三方共享',
    'privacy.sharing.body': '奇茨喵不会把已保存的数据发送到外部服务器，也不会提供给第三方。',
    'privacy.ads.title': '广告和分析工具',
    'privacy.ads.body': '奇茨喵不使用广告 SDK、分析 SDK 或第三方追踪工具。',
    'privacy.delete.title': '数据删除',
    'privacy.delete.body': '设备内保存的数据会在删除应用时一并删除。',
    'privacy.contact.title': '联系',
    'privacy.contact.body': '如对本隐私政策有疑问，请通过电子邮件联系我们。',
    'privacy.updated': '生效日期：2026年6月7日',
    'privacy.backCta': '返回奇茨喵介绍',
  },
  'zh-TW': {
    'common.privacy': '隱私',
    'common.privacyLong': '隱私權政策',
    'privacy.meta.description': '奇茲喵不會收集或向外部傳輸個人資訊。鬧鐘設定資料只會儲存在裝置內。',
    'privacy.meta.title': '奇茲喵隱私權政策',
    'privacy.hero.eyebrow': '隱私權政策',
    'privacy.hero.title': '奇茲喵不會收集個人資訊。',
    'privacy.hero.lead': '鬧鐘時間、重複日期和鈴聲等設定只會儲存在使用者的裝置內。',
    'privacy.summary.aria': '隱私摘要',
    'privacy.summary.collect.title': '不收集',
    'privacy.summary.collect.body': '我們不會收集姓名、電子郵件、位置、聯絡人或裝置 ID。',
    'privacy.summary.local.title': '儲存在裝置內',
    'privacy.summary.local.body': '鬧鐘設定資料不會傳送到外部伺服器。',
    'privacy.summary.thirdParty.title': '沒有追蹤工具',
    'privacy.summary.thirdParty.body': '我們不使用廣告 SDK、分析 SDK 或第三方追蹤工具。',
    'privacy.policy.title': '奇茲喵隱私權政策',
    'privacy.collection.title': '收集的個人資訊',
    'privacy.collection.body': '奇茲喵不會收集姓名、電子郵件、位置、聯絡人、裝置識別碼等可識別個人的資訊。',
    'privacy.local.title': '儲存在裝置內的資料',
    'privacy.local.body': '鬧鐘時間、重複日期、鈴聲、顏色等應用程式設定只會儲存在使用者的裝置內。',
    'privacy.sharing.title': '外部傳輸與第三方提供',
    'privacy.sharing.body': '奇茲喵不會把已儲存的資料傳送到外部伺服器，也不會提供給第三方。',
    'privacy.ads.title': '廣告與分析工具',
    'privacy.ads.body': '奇茲喵不使用廣告 SDK、分析 SDK 或第三方追蹤工具。',
    'privacy.delete.title': '資料刪除',
    'privacy.delete.body': '裝置內儲存的資料會在刪除應用程式時一併刪除。',
    'privacy.contact.title': '聯絡',
    'privacy.contact.body': '如對本隱私權政策有疑問，請透過電子郵件聯絡我們。',
    'privacy.updated': '生效日期：2026年6月7日',
    'privacy.backCta': '返回奇茲喵介紹',
  },
  vi: {
    'common.privacy': 'Quyền riêng tư',
    'common.privacyLong': 'Chính sách quyền riêng tư',
    'privacy.meta.description':
      'Kitsnyang không thu thập hoặc gửi thông tin cá nhân ra bên ngoài. Dữ liệu cài đặt báo thức chỉ được lưu trên thiết bị.',
    'privacy.meta.title': 'Chính sách quyền riêng tư của Kitsnyang',
    'privacy.hero.eyebrow': 'Chính sách quyền riêng tư',
    'privacy.hero.title': 'Kitsnyang không thu thập thông tin cá nhân.',
    'privacy.hero.lead': 'Các cài đặt như giờ báo thức, ngày lặp lại và âm báo chỉ được lưu trên thiết bị của bạn.',
    'privacy.summary.aria': 'Tóm tắt quyền riêng tư',
    'privacy.summary.collect.title': 'Không thu thập',
    'privacy.summary.collect.body': 'Chúng tôi không thu thập tên, email, vị trí, danh bạ hoặc ID thiết bị.',
    'privacy.summary.local.title': 'Lưu trên thiết bị',
    'privacy.summary.local.body': 'Dữ liệu cài đặt báo thức không được gửi đến máy chủ bên ngoài.',
    'privacy.summary.thirdParty.title': 'Không có công cụ theo dõi',
    'privacy.summary.thirdParty.body': 'Chúng tôi không dùng SDK quảng cáo, SDK phân tích hoặc công cụ theo dõi của bên thứ ba.',
    'privacy.policy.title': 'Chính sách quyền riêng tư của Kitsnyang',
    'privacy.collection.title': 'Thông tin cá nhân được thu thập',
    'privacy.collection.body':
      'Kitsnyang không thu thập thông tin có thể nhận dạng bạn như tên, email, vị trí, danh bạ hoặc mã định danh thiết bị.',
    'privacy.local.title': 'Dữ liệu lưu trên thiết bị',
    'privacy.local.body': 'Các cài đặt như giờ báo thức, ngày lặp lại, âm báo và màu sắc chỉ được lưu trên thiết bị của bạn.',
    'privacy.sharing.title': 'Gửi ra bên ngoài và chia sẻ với bên thứ ba',
    'privacy.sharing.body': 'Kitsnyang không gửi dữ liệu đã lưu đến máy chủ bên ngoài hoặc chia sẻ với bên thứ ba.',
    'privacy.ads.title': 'Quảng cáo và phân tích',
    'privacy.ads.body': 'Kitsnyang không dùng SDK quảng cáo, SDK phân tích hoặc công cụ theo dõi của bên thứ ba.',
    'privacy.delete.title': 'Xóa dữ liệu',
    'privacy.delete.body': 'Dữ liệu lưu trên thiết bị sẽ bị xóa cùng khi bạn xóa ứng dụng.',
    'privacy.contact.title': 'Liên hệ',
    'privacy.contact.body': 'Nếu có câu hỏi về Chính sách quyền riêng tư này, vui lòng gửi email cho chúng tôi.',
    'privacy.updated': 'Ngày có hiệu lực: 7 tháng 6, 2026',
    'privacy.backCta': 'Quay lại Kitsnyang',
  },
  es: {
    'common.privacy': 'Privacidad',
    'common.privacyLong': 'Política de privacidad',
    'privacy.meta.description':
      'Kitsnyang no recopila ni transmite información personal. Los ajustes de alarma permanecen en tu dispositivo.',
    'privacy.meta.title': 'Política de privacidad de Kitsnyang',
    'privacy.hero.eyebrow': 'Política de privacidad',
    'privacy.hero.title': 'Kitsnyang no recopila información personal.',
    'privacy.hero.lead': 'Ajustes como la hora, los días de repetición y el sonido de la alarma se guardan solo en tu dispositivo.',
    'privacy.summary.aria': 'Resumen de privacidad',
    'privacy.summary.collect.title': 'Sin recopilación',
    'privacy.summary.collect.body': 'No recopilamos nombres, correos, ubicación, contactos ni ID de dispositivo.',
    'privacy.summary.local.title': 'Guardado en el dispositivo',
    'privacy.summary.local.body': 'Los ajustes de alarma no se envían a servidores externos.',
    'privacy.summary.thirdParty.title': 'Sin herramientas de seguimiento',
    'privacy.summary.thirdParty.body': 'No usamos SDK de anuncios, SDK de analítica ni herramientas de seguimiento de terceros.',
    'privacy.policy.title': 'Política de privacidad de Kitsnyang',
    'privacy.collection.title': 'Información personal recopilada',
    'privacy.collection.body':
      'Kitsnyang no recopila información que pueda identificarte, como nombre, correo, ubicación, contactos o identificadores del dispositivo.',
    'privacy.local.title': 'Datos guardados en tu dispositivo',
    'privacy.local.body': 'Los ajustes de la app, como hora, días de repetición, sonido y color, se guardan solo en tu dispositivo.',
    'privacy.sharing.title': 'Transferencia externa y terceros',
    'privacy.sharing.body': 'Kitsnyang no envía datos guardados a servidores externos ni los comparte con terceros.',
    'privacy.ads.title': 'Anuncios y analítica',
    'privacy.ads.body': 'Kitsnyang no usa SDK de anuncios, SDK de analítica ni herramientas de seguimiento de terceros.',
    'privacy.delete.title': 'Eliminación de datos',
    'privacy.delete.body': 'Los datos guardados en tu dispositivo se eliminan al eliminar la app.',
    'privacy.contact.title': 'Contacto',
    'privacy.contact.body': 'Para preguntas sobre esta Política de privacidad, escríbenos por email.',
    'privacy.updated': 'Fecha de entrada en vigor: 7 de junio de 2026',
    'privacy.backCta': 'Volver a Kitsnyang',
  },
  fr: {
    'common.privacy': 'Confidentialité',
    'common.privacyLong': 'Politique de confidentialité',
    'privacy.meta.description':
      'Kitsnyang ne collecte ni ne transmet d’informations personnelles. Les réglages d’alarme restent sur votre appareil.',
    'privacy.meta.title': 'Politique de confidentialité de Kitsnyang',
    'privacy.hero.eyebrow': 'Politique de confidentialité',
    'privacy.hero.title': 'Kitsnyang ne collecte pas d’informations personnelles.',
    'privacy.hero.lead': 'Les réglages comme l’heure, les jours de répétition et le son restent uniquement sur votre appareil.',
    'privacy.summary.aria': 'Résumé de confidentialité',
    'privacy.summary.collect.title': 'Aucune collecte',
    'privacy.summary.collect.body': 'Nous ne collectons pas les noms, emails, lieux, contacts ou identifiants d’appareil.',
    'privacy.summary.local.title': 'Stocké sur l’appareil',
    'privacy.summary.local.body': 'Les réglages d’alarme ne sont pas envoyés vers des serveurs externes.',
    'privacy.summary.thirdParty.title': 'Aucun suivi',
    'privacy.summary.thirdParty.body': 'Nous n’utilisons aucun SDK publicitaire, SDK d’analyse ou outil de suivi tiers.',
    'privacy.policy.title': 'Politique de confidentialité de Kitsnyang',
    'privacy.collection.title': 'Informations personnelles collectées',
    'privacy.collection.body':
      'Kitsnyang ne collecte aucune information permettant de vous identifier, comme le nom, l’email, la position, les contacts ou les identifiants d’appareil.',
    'privacy.local.title': 'Données stockées sur votre appareil',
    'privacy.local.body': 'Les réglages de l’app, comme l’heure, les jours de répétition, le son et la couleur, sont stockés uniquement sur votre appareil.',
    'privacy.sharing.title': 'Transfert externe et partage avec des tiers',
    'privacy.sharing.body': 'Kitsnyang n’envoie pas les données stockées vers des serveurs externes et ne les partage pas avec des tiers.',
    'privacy.ads.title': 'Publicité et analyse',
    'privacy.ads.body': 'Kitsnyang n’utilise aucun SDK publicitaire, SDK d’analyse ou outil de suivi tiers.',
    'privacy.delete.title': 'Suppression des données',
    'privacy.delete.body': 'Les données stockées sur votre appareil sont supprimées lorsque vous supprimez l’app.',
    'privacy.contact.title': 'Contact',
    'privacy.contact.body': 'Pour toute question sur cette Politique de confidentialité, contactez-nous par email.',
    'privacy.updated': 'Date d’entrée en vigueur : 7 juin 2026',
    'privacy.backCta': 'Retour à Kitsnyang',
  },
  de: {
    'common.privacy': 'Datenschutz',
    'common.privacyLong': 'Datenschutzerklärung',
    'privacy.meta.description':
      'Kitsnyang sammelt oder verfolgt keine personenbezogenen Daten. Weckereinstellungen und Wiederherstellungsstatus bleiben auf Ihrem Gerät.',
    'privacy.meta.title': 'Kitsnyang Datenschutzerklärung',
    'privacy.hero.eyebrow': 'Datenschutzerklärung',
    'privacy.hero.title': 'Kitsnyang sammelt keine personenbezogenen Daten.',
    'privacy.hero.lead': 'Weckzeit, Wiederholungstage, Weckklänge und Wiederherstellungsstatus bleiben auf Ihrem Gerät.',
    'privacy.summary.aria': 'Datenschutzübersicht',
    'privacy.summary.collect.title': 'Keine Erhebung',
    'privacy.summary.collect.body': 'Wir erheben keine Namen, E-Mail-Adressen, Standorte, Kontakte oder Geräte-IDs.',
    'privacy.summary.local.title': 'Auf dem Gerät gespeichert',
    'privacy.summary.local.body': 'Weckereinstellungen werden nicht an externe Server gesendet.',
    'privacy.summary.thirdParty.title': 'Keine Tracking-Tools',
    'privacy.summary.thirdParty.body': 'Wir verwenden keine Werbe-SDKs, Analyse-SDKs oder Tracking-Tools Dritter.',
    'privacy.policy.title': 'Kitsnyang Datenschutzerklärung',
    'privacy.collection.title': 'Erhobene personenbezogene Daten',
    'privacy.collection.body':
      'Kitsnyang erhebt keine Informationen, die Sie identifizieren können, wie Name, E-Mail, Standort, Kontakte oder Gerätekennungen.',
    'privacy.local.title': 'Auf Ihrem Gerät gespeicherte Daten',
    'privacy.local.body':
      'Kitsnyang kann die folgenden Daten auf Ihrem Gerät speichern, um Wecker bereitzustellen und die App zuverlässig wiederherzustellen.',
    'privacy.local.item.alarm': 'Weckzeit, Wiederholungstage, Weckklang, Farbe und Ein-/Aus-Status',
    'privacy.local.item.preference': 'Von Ihnen gewählte Einstellungen wie Design und App-Anzeige',
    'privacy.local.item.recovery': 'Lokale Statusdaten für Klingeln, Ausschalten und Wiederherstellung nach Neustart',
    'privacy.permissions.title': 'Verwendung von Berechtigungen',
    'privacy.permissions.body': 'Von Kitsnyang angeforderte Berechtigungen werden nur zum Planen und Auslösen von Weckern verwendet.',
    'privacy.permissions.item.notification': 'Benachrichtigungen: werden verwendet, um Wecker zur eingestellten Zeit anzuzeigen und klingeln zu lassen.',
    'privacy.permissions.item.alarm':
      'Exakte Wecker: werden verwendet, damit Wecker auch bei gesperrtem Gerät oder Energiesparen zur geplanten Zeit klingeln.',
    'privacy.permissions.item.sound': 'Ton und Vibration: werden verwendet, um Sie mit dem gewählten Weckklang und Vibration zu wecken.',
    'privacy.sharing.title': 'Externe Übertragung und Weitergabe an Dritte',
    'privacy.sharing.body': 'Kitsnyang sendet gespeicherte Daten nicht an externe Server und gibt sie nicht an Dritte weiter.',
    'privacy.ads.title': 'Werbung und Analyse',
    'privacy.ads.body': 'Kitsnyang verwendet keine Werbe-SDKs, Analyse-SDKs oder Tracking-Tools Dritter.',
    'privacy.delete.title': 'Daten löschen',
    'privacy.delete.body': 'Auf Ihrem Gerät gespeicherte Daten werden gelöscht, wenn Sie die App löschen.',
    'privacy.retention.title': 'Aufbewahrungsdauer',
    'privacy.retention.body': 'Auf Ihrem Gerät gespeicherte Daten bleiben dort, bis Sie die Weckerdaten oder die App löschen.',
    'privacy.children.title': 'Datenschutz von Kindern',
    'privacy.children.body': 'Kitsnyang erhebt wissentlich keine personenbezogenen Daten von Nutzern, auch nicht von Kindern.',
    'privacy.changes.title': 'Änderungen dieser Erklärung',
    'privacy.changes.body':
      'Wenn sich die Datenverarbeitung von Kitsnyang ändert, aktualisieren wir das Datum des Inkrafttretens und den Inhalt dieser Seite.',
    'privacy.contact.title': 'Kontakt',
    'privacy.contact.body': 'Bei Fragen zu dieser Datenschutzerklärung senden Sie uns bitte eine E-Mail.',
    'privacy.updated': 'Gültig ab: 7. Juni 2026',
    'privacy.backCta': 'Zurück zu Kitsnyang',
  },
  pt: {
    'common.privacy': 'Privacidade',
    'common.privacyLong': 'Política de Privacidade',
    'privacy.meta.description':
      'Kitsnyang não coleta nem rastreia informações pessoais. Ajustes de alarme e estado de recuperação ficam no seu dispositivo.',
    'privacy.meta.title': 'Política de Privacidade do Kitsnyang',
    'privacy.hero.eyebrow': 'Política de Privacidade',
    'privacy.hero.title': 'Kitsnyang não coleta informações pessoais.',
    'privacy.hero.lead': 'Horário, dias de repetição, sons de alarme e estado de recuperação ficam no seu dispositivo.',
    'privacy.summary.aria': 'Resumo de privacidade',
    'privacy.summary.collect.title': 'Sem coleta',
    'privacy.summary.collect.body': 'Não coletamos nomes, emails, localização, contatos ou IDs do dispositivo.',
    'privacy.summary.local.title': 'Salvo no dispositivo',
    'privacy.summary.local.body': 'Os ajustes de alarme não são enviados a servidores externos.',
    'privacy.summary.thirdParty.title': 'Sem rastreamento',
    'privacy.summary.thirdParty.body': 'Não usamos SDKs de anúncios, SDKs de análise ou ferramentas de rastreamento de terceiros.',
    'privacy.policy.title': 'Política de Privacidade do Kitsnyang',
    'privacy.collection.title': 'Informações pessoais coletadas',
    'privacy.collection.body':
      'Kitsnyang não coleta informações que possam identificar você, como nome, email, localização, contatos ou identificadores do dispositivo.',
    'privacy.local.title': 'Dados salvos no seu dispositivo',
    'privacy.local.body':
      'Kitsnyang pode salvar os dados abaixo no seu dispositivo para fornecer alarmes e recuperar o app com segurança.',
    'privacy.local.item.alarm': 'Horário, dias de repetição, som, cor e estado ligado/desligado do alarme',
    'privacy.local.item.preference': 'Preferências escolhidas pelo usuário, como tema e exibição do app',
    'privacy.local.item.recovery': 'Registros locais necessários para tocar, desligar e recuperar alarmes após reinício',
    'privacy.permissions.title': 'Como as permissões são usadas',
    'privacy.permissions.body': 'As permissões solicitadas pelo Kitsnyang são usadas apenas para agendar e tocar alarmes.',
    'privacy.permissions.item.notification': 'Notificações: usadas para mostrar e tocar alarmes no horário definido.',
    'privacy.permissions.item.alarm':
      'Alarmes exatos: usados para tocar no horário agendado mesmo com o dispositivo bloqueado ou economizando energia.',
    'privacy.permissions.item.sound': 'Som e vibração: usados para alertar você com o som e a vibração escolhidos.',
    'privacy.sharing.title': 'Transferência externa e compartilhamento',
    'privacy.sharing.body': 'Kitsnyang não envia dados salvos a servidores externos nem os compartilha com terceiros.',
    'privacy.ads.title': 'Anúncios e análise',
    'privacy.ads.body': 'Kitsnyang não usa SDKs de anúncios, SDKs de análise ou ferramentas de rastreamento de terceiros.',
    'privacy.delete.title': 'Exclusão de dados',
    'privacy.delete.body': 'Os dados salvos no dispositivo são excluídos quando você exclui o app.',
    'privacy.retention.title': 'Período de retenção',
    'privacy.retention.body': 'Os dados salvos no dispositivo permanecem lá até você excluir os alarmes ou excluir o app.',
    'privacy.children.title': 'Privacidade de crianças',
    'privacy.children.body': 'Kitsnyang não coleta intencionalmente informações pessoais de nenhum usuário, incluindo crianças.',
    'privacy.changes.title': 'Alterações nesta política',
    'privacy.changes.body':
      'Se as práticas de dados do Kitsnyang mudarem, atualizaremos a data de vigência e o conteúdo desta página.',
    'privacy.contact.title': 'Contato',
    'privacy.contact.body': 'Para dúvidas sobre esta Política de Privacidade, envie um email.',
    'privacy.updated': 'Data de vigência: 7 de junho de 2026',
    'privacy.backCta': 'Voltar ao Kitsnyang',
  },
  id: {
    'common.privacy': 'Privasi',
    'common.privacyLong': 'Kebijakan Privasi',
    'privacy.meta.description':
      'Kitsnyang tidak mengumpulkan atau melacak informasi pribadi. Pengaturan alarm dan status pemulihan tetap berada di perangkat Anda.',
    'privacy.meta.title': 'Kebijakan Privasi Kitsnyang',
    'privacy.hero.eyebrow': 'Kebijakan Privasi',
    'privacy.hero.title': 'Kitsnyang tidak mengumpulkan informasi pribadi.',
    'privacy.hero.lead': 'Waktu alarm, hari pengulangan, suara alarm, dan status pemulihan tetap berada di perangkat Anda.',
    'privacy.summary.aria': 'Ringkasan privasi',
    'privacy.summary.collect.title': 'Tidak mengumpulkan',
    'privacy.summary.collect.body': 'Kami tidak mengumpulkan nama, email, lokasi, kontak, atau ID perangkat.',
    'privacy.summary.local.title': 'Disimpan di perangkat',
    'privacy.summary.local.body': 'Pengaturan alarm tidak dikirim ke server eksternal.',
    'privacy.summary.thirdParty.title': 'Tanpa alat pelacakan',
    'privacy.summary.thirdParty.body': 'Kami tidak menggunakan SDK iklan, SDK analitik, atau alat pelacakan pihak ketiga.',
    'privacy.policy.title': 'Kebijakan Privasi Kitsnyang',
    'privacy.collection.title': 'Informasi pribadi yang dikumpulkan',
    'privacy.collection.body':
      'Kitsnyang tidak mengumpulkan informasi yang dapat mengidentifikasi Anda, seperti nama, email, lokasi, kontak, atau pengenal perangkat.',
    'privacy.local.title': 'Data yang disimpan di perangkat Anda',
    'privacy.local.body':
      'Kitsnyang dapat menyimpan data berikut di perangkat Anda untuk menyediakan alarm dan memulihkan app dengan andal.',
    'privacy.local.item.alarm': 'Waktu alarm, hari pengulangan, suara, warna, dan status aktif/nonaktif',
    'privacy.local.item.preference': 'Pengaturan pilihan pengguna seperti tema dan tampilan app',
    'privacy.local.item.recovery': 'Catatan status lokal untuk alarm berbunyi, dimatikan, dan dipulihkan setelah mulai ulang',
    'privacy.permissions.title': 'Cara izin digunakan',
    'privacy.permissions.body': 'Izin yang diminta Kitsnyang hanya digunakan untuk menjadwalkan dan membunyikan alarm.',
    'privacy.permissions.item.notification': 'Notifikasi: digunakan untuk menampilkan dan membunyikan alarm pada waktu yang Anda atur.',
    'privacy.permissions.item.alarm':
      'Alarm tepat waktu: digunakan agar alarm berbunyi pada waktu terjadwal saat perangkat terkunci atau hemat daya.',
    'privacy.permissions.item.sound': 'Suara dan getaran: digunakan untuk memberi tahu Anda dengan suara alarm dan getaran yang dipilih.',
    'privacy.sharing.title': 'Transfer eksternal dan berbagi pihak ketiga',
    'privacy.sharing.body': 'Kitsnyang tidak mengirim data tersimpan ke server eksternal atau membagikannya kepada pihak ketiga.',
    'privacy.ads.title': 'Iklan dan analitik',
    'privacy.ads.body': 'Kitsnyang tidak menggunakan SDK iklan, SDK analitik, atau alat pelacakan pihak ketiga.',
    'privacy.delete.title': 'Menghapus data',
    'privacy.delete.body': 'Data yang disimpan di perangkat Anda dihapus saat Anda menghapus app.',
    'privacy.retention.title': 'Masa penyimpanan',
    'privacy.retention.body': 'Data di perangkat Anda tetap tersimpan sampai Anda menghapus data alarm atau menghapus app.',
    'privacy.children.title': 'Privasi anak',
    'privacy.children.body': 'Kitsnyang tidak secara sadar mengumpulkan informasi pribadi dari pengguna mana pun, termasuk anak-anak.',
    'privacy.changes.title': 'Perubahan kebijakan ini',
    'privacy.changes.body':
      'Jika praktik penanganan data Kitsnyang berubah, kami akan memperbarui tanggal berlaku dan isi halaman ini.',
    'privacy.contact.title': 'Kontak',
    'privacy.contact.body': 'Untuk pertanyaan tentang Kebijakan Privasi ini, silakan kirim email kepada kami.',
    'privacy.updated': 'Tanggal berlaku: 7 Juni 2026',
    'privacy.backCta': 'Kembali ke Kitsnyang',
  },
  it: {
    'common.privacy': 'Privacy',
    'common.privacyLong': 'Informativa sulla privacy',
    'privacy.meta.description':
      'Kitsnyang non raccoglie né traccia informazioni personali. Le impostazioni della sveglia e lo stato di recupero restano sul tuo dispositivo.',
    'privacy.meta.title': 'Informativa sulla privacy di Kitsnyang',
    'privacy.hero.eyebrow': 'Informativa sulla privacy',
    'privacy.hero.title': 'Kitsnyang non raccoglie informazioni personali.',
    'privacy.hero.lead': 'Orario, giorni di ripetizione, suoni e stato di recupero restano sul tuo dispositivo.',
    'privacy.summary.aria': 'Riepilogo privacy',
    'privacy.summary.collect.title': 'Nessuna raccolta',
    'privacy.summary.collect.body': 'Non raccogliamo nomi, email, posizione, contatti o ID del dispositivo.',
    'privacy.summary.local.title': 'Salvato sul dispositivo',
    'privacy.summary.local.body': 'Le impostazioni della sveglia non vengono inviate a server esterni.',
    'privacy.summary.thirdParty.title': 'Nessun tracciamento',
    'privacy.summary.thirdParty.body': 'Non usiamo SDK pubblicitari, SDK di analisi o strumenti di tracciamento di terze parti.',
    'privacy.policy.title': 'Informativa sulla privacy di Kitsnyang',
    'privacy.collection.title': 'Informazioni personali raccolte',
    'privacy.collection.body':
      'Kitsnyang non raccoglie informazioni che possano identificarti, come nome, email, posizione, contatti o identificatori del dispositivo.',
    'privacy.local.title': 'Dati salvati sul tuo dispositivo',
    'privacy.local.body':
      'Kitsnyang può salvare i seguenti dati sul tuo dispositivo per fornire le sveglie e ripristinare l’app in modo affidabile.',
    'privacy.local.item.alarm': 'Orario, giorni di ripetizione, suono, colore e stato attivo/non attivo della sveglia',
    'privacy.local.item.preference': 'Impostazioni scelte dall’utente, come tema e visualizzazione dell’app',
    'privacy.local.item.recovery': 'Stati locali necessari per suoneria, spegnimento e ripristino dopo il riavvio',
    'privacy.permissions.title': 'Uso delle autorizzazioni',
    'privacy.permissions.body': 'Le autorizzazioni richieste da Kitsnyang vengono usate solo per programmare e far suonare le sveglie.',
    'privacy.permissions.item.notification': 'Notifiche: usate per mostrare e far suonare le sveglie all’orario impostato.',
    'privacy.permissions.item.alarm':
      'Sveglie precise: usate per far suonare la sveglia all’orario previsto quando il dispositivo è bloccato o in risparmio energetico.',
    'privacy.permissions.item.sound': 'Suono e vibrazione: usati per avvisarti con il suono e la vibrazione scelti.',
    'privacy.sharing.title': 'Trasferimento esterno e condivisione',
    'privacy.sharing.body': 'Kitsnyang non invia dati salvati a server esterni e non li condivide con terze parti.',
    'privacy.ads.title': 'Pubblicità e analisi',
    'privacy.ads.body': 'Kitsnyang non usa SDK pubblicitari, SDK di analisi o strumenti di tracciamento di terze parti.',
    'privacy.delete.title': 'Eliminazione dei dati',
    'privacy.delete.body': 'I dati salvati sul dispositivo vengono eliminati quando elimini l’app.',
    'privacy.retention.title': 'Periodo di conservazione',
    'privacy.retention.body': 'I dati salvati sul dispositivo restano lì finché elimini i dati della sveglia o elimini l’app.',
    'privacy.children.title': 'Privacy dei minori',
    'privacy.children.body': 'Kitsnyang non raccoglie consapevolmente informazioni personali da alcun utente, inclusi i minori.',
    'privacy.changes.title': 'Modifiche a questa informativa',
    'privacy.changes.body':
      'Se le pratiche di gestione dei dati di Kitsnyang cambiano, aggiorneremo la data di efficacia e il contenuto di questa pagina.',
    'privacy.contact.title': 'Contatto',
    'privacy.contact.body': 'Per domande su questa Informativa sulla privacy, inviaci un’email.',
    'privacy.updated': 'Data di efficacia: 7 giugno 2026',
    'privacy.backCta': 'Torna a Kitsnyang',
  },
  th: {
    'common.privacy': 'ความเป็นส่วนตัว',
    'common.privacyLong': 'นโยบายความเป็นส่วนตัว',
    'privacy.meta.description':
      'Kitsnyang ไม่เก็บรวบรวมหรือติดตามข้อมูลส่วนบุคคล การตั้งค่านาฬิกาปลุกและสถานะกู้คืนจะอยู่บนอุปกรณ์ของคุณเท่านั้น',
    'privacy.meta.title': 'นโยบายความเป็นส่วนตัวของ Kitsnyang',
    'privacy.hero.eyebrow': 'นโยบายความเป็นส่วนตัว',
    'privacy.hero.title': 'Kitsnyang ไม่เก็บรวบรวมข้อมูลส่วนบุคคล',
    'privacy.hero.lead': 'เวลา วันทำซ้ำ เสียงปลุก และสถานะกู้คืนจะอยู่บนอุปกรณ์ของคุณเท่านั้น',
    'privacy.summary.aria': 'สรุปความเป็นส่วนตัว',
    'privacy.summary.collect.title': 'ไม่มีการเก็บรวบรวม',
    'privacy.summary.collect.body': 'เราไม่เก็บชื่อ อีเมล ตำแหน่ง รายชื่อ หรือ ID อุปกรณ์',
    'privacy.summary.local.title': 'บันทึกในอุปกรณ์',
    'privacy.summary.local.body': 'ข้อมูลการตั้งค่านาฬิกาปลุกจะไม่ถูกส่งไปยังเซิร์ฟเวอร์ภายนอก',
    'privacy.summary.thirdParty.title': 'ไม่มีเครื่องมือติดตาม',
    'privacy.summary.thirdParty.body': 'เราไม่ใช้ SDK โฆษณา SDK วิเคราะห์ หรือเครื่องมือติดตามของบุคคลที่สาม',
    'privacy.policy.title': 'นโยบายความเป็นส่วนตัวของ Kitsnyang',
    'privacy.collection.title': 'ข้อมูลส่วนบุคคลที่เก็บรวบรวม',
    'privacy.collection.body': 'Kitsnyang ไม่เก็บข้อมูลที่ระบุตัวตนคุณได้ เช่น ชื่อ อีเมล ตำแหน่ง รายชื่อ หรือรหัสอุปกรณ์',
    'privacy.local.title': 'ข้อมูลที่บันทึกในอุปกรณ์ของคุณ',
    'privacy.local.body': 'Kitsnyang อาจบันทึกข้อมูลต่อไปนี้ในอุปกรณ์ของคุณเพื่อให้ปลุกได้และกู้คืนแอปได้อย่างเสถียร',
    'privacy.local.item.alarm': 'เวลา วันทำซ้ำ เสียง สี และสถานะเปิด/ปิดของนาฬิกาปลุก',
    'privacy.local.item.preference': 'การตั้งค่าที่ผู้ใช้เลือก เช่น ธีมและการแสดงผลของแอป',
    'privacy.local.item.recovery': 'สถานะในเครื่องที่จำเป็นสำหรับการปลุก การปิดปลุก และการกู้คืนหลังรีสตาร์ท',
    'privacy.permissions.title': 'วิธีใช้สิทธิ์',
    'privacy.permissions.body': 'สิทธิ์ที่ Kitsnyang ขอจะใช้เฉพาะเพื่อกำหนดเวลาและส่งเสียงปลุกเท่านั้น',
    'privacy.permissions.item.notification': 'การแจ้งเตือน: ใช้เพื่อแสดงและส่งเสียงปลุกตามเวลาที่คุณตั้งไว้',
    'privacy.permissions.item.alarm': 'นาฬิกาปลุกที่แม่นยำ: ใช้เพื่อปลุกตามเวลาที่ตั้งไว้เมื่ออุปกรณ์ล็อกอยู่หรืออยู่ในโหมดประหยัดพลังงาน',
    'privacy.permissions.item.sound': 'เสียงและการสั่น: ใช้แจ้งเตือนด้วยเสียงปลุกและการสั่นที่คุณเลือก',
    'privacy.sharing.title': 'การส่งออกภายนอกและการแบ่งปันกับบุคคลที่สาม',
    'privacy.sharing.body': 'Kitsnyang ไม่ส่งข้อมูลที่บันทึกไว้ไปยังเซิร์ฟเวอร์ภายนอกและไม่แบ่งปันกับบุคคลที่สาม',
    'privacy.ads.title': 'โฆษณาและการวิเคราะห์',
    'privacy.ads.body': 'Kitsnyang ไม่ใช้ SDK โฆษณา SDK วิเคราะห์ หรือเครื่องมือติดตามของบุคคลที่สาม',
    'privacy.delete.title': 'การลบข้อมูล',
    'privacy.delete.body': 'ข้อมูลที่บันทึกในอุปกรณ์ของคุณจะถูกลบเมื่อคุณลบแอป',
    'privacy.retention.title': 'ระยะเวลาการเก็บรักษา',
    'privacy.retention.body': 'ข้อมูลที่บันทึกในอุปกรณ์จะอยู่จนกว่าคุณจะลบข้อมูลนาฬิกาปลุกหรือลบแอป',
    'privacy.children.title': 'ความเป็นส่วนตัวของเด็ก',
    'privacy.children.body': 'Kitsnyang ไม่จงใจเก็บรวบรวมข้อมูลส่วนบุคคลจากผู้ใช้ใด ๆ รวมถึงเด็ก',
    'privacy.changes.title': 'การเปลี่ยนแปลงนโยบายนี้',
    'privacy.changes.body': 'หากแนวทางจัดการข้อมูลของ Kitsnyang เปลี่ยนแปลง เราจะอัปเดตวันที่มีผลและเนื้อหาในหน้านี้',
    'privacy.contact.title': 'ติดต่อ',
    'privacy.contact.body': 'หากมีคำถามเกี่ยวกับนโยบายความเป็นส่วนตัวนี้ โปรดส่งอีเมลถึงเรา',
    'privacy.updated': 'วันที่มีผล: 7 มิถุนายน 2026',
    'privacy.backCta': 'กลับไปที่ Kitsnyang',
  },
  ar: {
    'common.privacy': 'الخصوصية',
    'common.privacyLong': 'سياسة الخصوصية',
    'privacy.meta.description':
      'لا يجمع Kitsnyang المعلومات الشخصية ولا يتتبعها. تبقى إعدادات المنبه وحالة الاسترداد على جهازك.',
    'privacy.meta.title': 'سياسة خصوصية Kitsnyang',
    'privacy.hero.eyebrow': 'سياسة الخصوصية',
    'privacy.hero.title': 'لا يجمع Kitsnyang معلومات شخصية.',
    'privacy.hero.lead': 'يبقى وقت المنبه وأيام التكرار وأصوات المنبه وحالة الاسترداد على جهازك.',
    'privacy.summary.aria': 'ملخص الخصوصية',
    'privacy.summary.collect.title': 'لا نجمع بيانات',
    'privacy.summary.collect.body': 'لا نجمع الأسماء أو البريد الإلكتروني أو الموقع أو جهات الاتصال أو معرفات الجهاز.',
    'privacy.summary.local.title': 'محفوظ على الجهاز',
    'privacy.summary.local.body': 'لا يتم إرسال إعدادات المنبه إلى خوادم خارجية.',
    'privacy.summary.thirdParty.title': 'لا توجد أدوات تتبع',
    'privacy.summary.thirdParty.body': 'لا نستخدم حزم إعلانات أو تحليلات أو أدوات تتبع تابعة لجهات خارجية.',
    'privacy.policy.title': 'سياسة خصوصية Kitsnyang',
    'privacy.collection.title': 'المعلومات الشخصية التي يتم جمعها',
    'privacy.collection.body':
      'لا يجمع Kitsnyang معلومات يمكن أن تحدد هويتك، مثل الاسم أو البريد الإلكتروني أو الموقع أو جهات الاتصال أو معرفات الجهاز.',
    'privacy.local.title': 'البيانات المحفوظة على جهازك',
    'privacy.local.body': 'قد يحفظ Kitsnyang البيانات التالية على جهازك لتوفير المنبهات واسترداد التطبيق بشكل موثوق.',
    'privacy.local.item.alarm': 'وقت المنبه وأيام التكرار والصوت واللون وحالة التشغيل أو الإيقاف',
    'privacy.local.item.preference': 'الإعدادات التي يختارها المستخدم مثل السمة وطريقة عرض التطبيق',
    'privacy.local.item.recovery': 'سجلات حالة محلية لازمة للرنين والإيقاف والاسترداد بعد إعادة التشغيل',
    'privacy.permissions.title': 'كيفية استخدام الأذونات',
    'privacy.permissions.body': 'تستخدم الأذونات التي يطلبها Kitsnyang فقط لجدولة المنبهات وتشغيلها.',
    'privacy.permissions.item.notification': 'الإشعارات: تستخدم لعرض المنبه وتشغيله في الوقت الذي تحدده.',
    'privacy.permissions.item.alarm': 'المنبهات الدقيقة: تستخدم لتشغيل المنبه في الوقت المحدد عندما يكون الجهاز مقفلا أو في وضع توفير الطاقة.',
    'privacy.permissions.item.sound': 'الصوت والاهتزاز: يستخدمان لتنبيهك بصوت المنبه والاهتزاز المختارين.',
    'privacy.sharing.title': 'النقل الخارجي والمشاركة مع أطراف ثالثة',
    'privacy.sharing.body': 'لا يرسل Kitsnyang البيانات المحفوظة إلى خوادم خارجية ولا يشاركها مع أطراف ثالثة.',
    'privacy.ads.title': 'الإعلانات والتحليلات',
    'privacy.ads.body': 'لا يستخدم Kitsnyang حزم إعلانات أو تحليلات أو أدوات تتبع تابعة لجهات خارجية.',
    'privacy.delete.title': 'حذف البيانات',
    'privacy.delete.body': 'يتم حذف البيانات المحفوظة على جهازك عند حذف التطبيق.',
    'privacy.retention.title': 'مدة الاحتفاظ',
    'privacy.retention.body': 'تبقى البيانات المحفوظة على جهازك إلى أن تحذف بيانات المنبه أو تحذف التطبيق.',
    'privacy.children.title': 'خصوصية الأطفال',
    'privacy.children.body': 'لا يجمع Kitsnyang عن علم معلومات شخصية من أي مستخدم، بما في ذلك الأطفال.',
    'privacy.changes.title': 'تغييرات هذه السياسة',
    'privacy.changes.body': 'إذا تغيرت ممارسات Kitsnyang في التعامل مع البيانات، فسنحدث تاريخ السريان ومحتوى هذه الصفحة.',
    'privacy.contact.title': 'تواصل',
    'privacy.contact.body': 'لأي أسئلة حول سياسة الخصوصية هذه، يرجى مراسلتنا عبر البريد الإلكتروني.',
    'privacy.updated': 'تاريخ السريان: 7 يونيو 2026',
    'privacy.backCta': 'العودة إلى Kitsnyang',
  },
  ru: {
    'common.privacy': 'Конфиденциальность',
    'common.privacyLong': 'Политика конфиденциальности',
    'privacy.meta.description':
      'Kitsnyang не собирает и не отслеживает персональные данные. Настройки будильника и состояние восстановления остаются на вашем устройстве.',
    'privacy.meta.title': 'Политика конфиденциальности Kitsnyang',
    'privacy.hero.eyebrow': 'Политика конфиденциальности',
    'privacy.hero.title': 'Kitsnyang не собирает персональные данные.',
    'privacy.hero.lead': 'Время будильника, дни повтора, звуки и состояние восстановления остаются на вашем устройстве.',
    'privacy.summary.aria': 'Кратко о конфиденциальности',
    'privacy.summary.collect.title': 'Без сбора данных',
    'privacy.summary.collect.body': 'Мы не собираем имена, email, местоположение, контакты или ID устройства.',
    'privacy.summary.local.title': 'Хранится на устройстве',
    'privacy.summary.local.body': 'Настройки будильника не отправляются на внешние серверы.',
    'privacy.summary.thirdParty.title': 'Без отслеживания',
    'privacy.summary.thirdParty.body': 'Мы не используем рекламные SDK, аналитические SDK или сторонние инструменты отслеживания.',
    'privacy.policy.title': 'Политика конфиденциальности Kitsnyang',
    'privacy.collection.title': 'Собираемые персональные данные',
    'privacy.collection.body':
      'Kitsnyang не собирает данные, которые могут идентифицировать вас, например имя, email, местоположение, контакты или идентификаторы устройства.',
    'privacy.local.title': 'Данные, сохраненные на вашем устройстве',
    'privacy.local.body':
      'Kitsnyang может сохранять следующие данные на вашем устройстве, чтобы обеспечивать работу будильников и надежное восстановление приложения.',
    'privacy.local.item.alarm': 'Время будильника, дни повтора, звук, цвет и состояние включения',
    'privacy.local.item.preference': 'Выбранные пользователем настройки, например тема и отображение приложения',
    'privacy.local.item.recovery': 'Локальные записи состояния для звонка, отключения и восстановления после перезапуска',
    'privacy.permissions.title': 'Как используются разрешения',
    'privacy.permissions.body': 'Разрешения, которые запрашивает Kitsnyang, используются только для планирования и срабатывания будильников.',
    'privacy.permissions.item.notification': 'Уведомления: используются, чтобы показать и запустить будильник в заданное время.',
    'privacy.permissions.item.alarm':
      'Точные будильники: используются, чтобы будильник сработал в заданное время, когда устройство заблокировано или экономит заряд.',
    'privacy.permissions.item.sound': 'Звук и вибрация: используются, чтобы предупредить вас выбранным звуком и вибрацией.',
    'privacy.sharing.title': 'Внешняя передача и передача третьим лицам',
    'privacy.sharing.body': 'Kitsnyang не отправляет сохраненные данные на внешние серверы и не передает их третьим лицам.',
    'privacy.ads.title': 'Реклама и аналитика',
    'privacy.ads.body': 'Kitsnyang не использует рекламные SDK, аналитические SDK или сторонние инструменты отслеживания.',
    'privacy.delete.title': 'Удаление данных',
    'privacy.delete.body': 'Данные, сохраненные на устройстве, удаляются при удалении приложения.',
    'privacy.retention.title': 'Срок хранения',
    'privacy.retention.body': 'Данные остаются на устройстве, пока вы не удалите данные будильника или приложение.',
    'privacy.children.title': 'Конфиденциальность детей',
    'privacy.children.body': 'Kitsnyang сознательно не собирает персональные данные пользователей, включая детей.',
    'privacy.changes.title': 'Изменения этой политики',
    'privacy.changes.body':
      'Если порядок обработки данных в Kitsnyang изменится, мы обновим дату вступления в силу и содержание этой страницы.',
    'privacy.contact.title': 'Контакт',
    'privacy.contact.body': 'По вопросам этой Политики конфиденциальности напишите нам по email.',
    'privacy.updated': 'Дата вступления в силу: 7 июня 2026 г.',
    'privacy.backCta': 'Назад к Kitsnyang',
  },
  tr: {
    'common.privacy': 'Gizlilik',
    'common.privacyLong': 'Gizlilik Politikası',
    'privacy.meta.description':
      'Kitsnyang kişisel bilgileri toplamaz veya izlemez. Alarm ayarları ve kurtarma durumu cihazınızda kalır.',
    'privacy.meta.title': 'Kitsnyang Gizlilik Politikası',
    'privacy.hero.eyebrow': 'Gizlilik Politikası',
    'privacy.hero.title': 'Kitsnyang kişisel bilgi toplamaz.',
    'privacy.hero.lead': 'Alarm saati, tekrar günleri, alarm sesleri ve kurtarma durumu cihazınızda kalır.',
    'privacy.summary.aria': 'Gizlilik özeti',
    'privacy.summary.collect.title': 'Veri toplama yok',
    'privacy.summary.collect.body': 'Ad, e-posta, konum, kişiler veya cihaz kimliği toplamıyoruz.',
    'privacy.summary.local.title': 'Cihazda saklanır',
    'privacy.summary.local.body': 'Alarm ayarları harici sunuculara gönderilmez.',
    'privacy.summary.thirdParty.title': 'Takip aracı yok',
    'privacy.summary.thirdParty.body': 'Reklam SDK’ları, analiz SDK’ları veya üçüncü taraf takip araçları kullanmıyoruz.',
    'privacy.policy.title': 'Kitsnyang Gizlilik Politikası',
    'privacy.collection.title': 'Toplanan kişisel bilgiler',
    'privacy.collection.body':
      'Kitsnyang ad, e-posta, konum, kişiler veya cihaz tanımlayıcıları gibi sizi tanımlayabilecek bilgileri toplamaz.',
    'privacy.local.title': 'Cihazınızda saklanan veriler',
    'privacy.local.body':
      'Kitsnyang alarmları sağlamak ve uygulamayı güvenilir biçimde kurtarmak için aşağıdaki verileri cihazınızda saklayabilir.',
    'privacy.local.item.alarm': 'Alarm saati, tekrar günleri, ses, renk ve açık/kapalı durumu',
    'privacy.local.item.preference': 'Tema ve uygulama görünümü gibi kullanıcının seçtiği ayarlar',
    'privacy.local.item.recovery': 'Alarmın çalması, kapatılması ve yeniden başlatma sonrası kurtarma için yerel durum kayıtları',
    'privacy.permissions.title': 'İzinler nasıl kullanılır',
    'privacy.permissions.body': 'Kitsnyang tarafından istenen izinler yalnızca alarmları planlamak ve çaldırmak için kullanılır.',
    'privacy.permissions.item.notification': 'Bildirimler: ayarladığınız saatte alarmı göstermek ve çaldırmak için kullanılır.',
    'privacy.permissions.item.alarm':
      'Kesin alarmlar: cihaz kilitliyken veya güç tasarrufundayken alarmın planlanan saatte çalması için kullanılır.',
    'privacy.permissions.item.sound': 'Ses ve titreşim: seçtiğiniz alarm sesi ve titreşimle sizi uyarmak için kullanılır.',
    'privacy.sharing.title': 'Harici aktarım ve üçüncü taraf paylaşımı',
    'privacy.sharing.body': 'Kitsnyang saklanan verileri harici sunuculara göndermez ve üçüncü taraflarla paylaşmaz.',
    'privacy.ads.title': 'Reklamlar ve analiz',
    'privacy.ads.body': 'Kitsnyang reklam SDK’ları, analiz SDK’ları veya üçüncü taraf takip araçları kullanmaz.',
    'privacy.delete.title': 'Verileri silme',
    'privacy.delete.body': 'Cihazınızda saklanan veriler uygulamayı sildiğinizde silinir.',
    'privacy.retention.title': 'Saklama süresi',
    'privacy.retention.body': 'Cihazınızda saklanan veriler, alarm verilerini veya uygulamayı silene kadar cihazda kalır.',
    'privacy.children.title': 'Çocukların gizliliği',
    'privacy.children.body': 'Kitsnyang çocuklar dahil hiçbir kullanıcıdan bilerek kişisel bilgi toplamaz.',
    'privacy.changes.title': 'Bu politikadaki değişiklikler',
    'privacy.changes.body':
      'Kitsnyang’ın veri işleme uygulamaları değişirse bu sayfanın yürürlük tarihini ve içeriğini güncelleriz.',
    'privacy.contact.title': 'İletişim',
    'privacy.contact.body': 'Bu Gizlilik Politikası ile ilgili sorularınız için lütfen bize e-posta gönderin.',
    'privacy.updated': 'Yürürlük tarihi: 7 Haziran 2026',
    'privacy.backCta': 'Kitsnyang’a geri dön',
  },
};

const EIVIL_PROMOTION_TRANSLATIONS = {
  ko: {
    'eivil.meta.description': 'Eivil은 열린 탭을 카드처럼 넘기고, 웹페이지와 자연스럽게 어우러지는 플로팅 독으로 탐색하는 iPhone 웹 브라우저입니다.',
    'eivil.meta.title': 'Eivil - 웹을 카드처럼 넘기는 브라우저',
    'eivil.icon.alt': 'Eivil 앱 아이콘',
    'eivil.hero.eyebrow': 'iPhone을 위한 공간형 웹 브라우저',
    'eivil.hero.title': '웹을 카드처럼 넘기세요.',
    'eivil.hero.lead': '열린 탭은 한 장씩 손에 잡히고, 플로팅 독은 웹페이지에 맞춰 자리를 비웁니다.',
    'eivil.proof.aria': 'Eivil 핵심 특징',
    'eivil.proof.cards': '카드형 탭',
    'eivil.proof.dock': '플로팅 독',
    'eivil.proof.local': '기기 내 저장',
    'eivil.heroStage.aria': 'Eivil 탭 화면',
    'eivil.dock.alt': '웹페이지 아래에 떠 있는 Eivil 플로팅 독',
    'eivil.tabs.alt': '카드처럼 겹쳐진 Eivil 탭 목록',
    'eivil.statement.eyebrow': '탭을 보는 새로운 거리',
    'eivil.statement.title': '목록 대신, 공간.',
    'eivil.statement.body': '모든 탭을 같은 크기의 카드로 펼치고, 손가락으로 스르륵 넘겨 원하는 페이지를 앞으로 가져오세요.',
    'eivil.dock.eyebrow': '페이지를 가리지 않게',
    'eivil.dock.title': '독은 떠 있고, 웹은 그대로.',
    'eivil.dock.body': '손가락 가까이에 머물다가 키보드나 웹사이트의 하단 메뉴가 나타나면 자연스럽게 자리를 비웁니다.',
    'eivil.search.alt': 'Eivil 검색 및 주소 입력 화면',
    'eivil.search.eyebrow': '주소와 검색을 한곳에서',
    'eivil.search.title': '찾고, 붙여넣고, 바로 이동.',
    'eivil.search.body': '주소 입력과 웹 검색, 열린 탭, 북마크와 방문 기록을 하나의 검색 경험으로 연결합니다.',
    'eivil.library.eyebrow': '필요한 브라우저 기본기',
    'eivil.library.title': '기억할 것은 남기고, 지울 것은 한 번에.',
    'eivil.library.body': '북마크, 방문 기록, 세션 복원과 브라우징 데이터 삭제를 지원합니다. Eivil 계정은 필요하지 않습니다.',
    'eivil.settings.alt': '방문 기록과 북마크가 표시된 Eivil 설정 화면',
    'eivil.closing.eyebrow': '한 장씩 더 가볍게',
    'eivil.closing.title': '웹을 움직이는 감각부터 다시 만들었습니다.',
    'eivil.closing.body': '탐색 데이터는 기기에 저장되며, 개발자 분석 도구나 광고 SDK를 사용하지 않습니다.',
    'eivil.closing.privacy': '개인정보 처리방침 보기',
    'eivil.closing.support': '문의하기',
  },
  en: {
    'eivil.meta.description': 'Eivil is an iPhone browser with card-like tabs and a floating dock that makes room for the web.',
    'eivil.meta.title': 'Eivil - Browse the web like cards',
    'eivil.icon.alt': 'Eivil app icon',
    'eivil.hero.eyebrow': 'A spatial web browser for iPhone',
    'eivil.hero.title': 'Swipe through the web like cards.',
    'eivil.hero.lead': 'Open tabs feel tangible, one card at a time, while the floating dock makes room for the page.',
    'eivil.proof.aria': 'Eivil highlights',
    'eivil.proof.cards': 'Card tabs',
    'eivil.proof.dock': 'Floating dock',
    'eivil.proof.local': 'On-device data',
    'eivil.heroStage.aria': 'Eivil tab interface',
    'eivil.dock.alt': 'Eivil floating dock above a web page',
    'eivil.tabs.alt': 'Eivil tabs stacked like cards',
    'eivil.statement.eyebrow': 'A new distance from your tabs',
    'eivil.statement.title': 'Space, not a list.',
    'eivil.statement.body': 'Lay every tab out as an equal-sized card, then glide through them to bring the page you want forward.',
    'eivil.dock.eyebrow': 'Out of the page’s way',
    'eivil.dock.title': 'The dock floats. The web stays whole.',
    'eivil.dock.body': 'It stays within reach, then moves naturally when the keyboard or a website’s bottom navigation appears.',
    'eivil.search.alt': 'Eivil search and address interface',
    'eivil.search.eyebrow': 'Address and search, together',
    'eivil.search.title': 'Find it. Paste it. Go.',
    'eivil.search.body': 'Addresses, web search, open tabs, bookmarks, and history come together in one search experience.',
    'eivil.library.eyebrow': 'Browser essentials',
    'eivil.library.title': 'Keep what matters. Clear the rest.',
    'eivil.library.body': 'Bookmarks, history, session restore, and browsing-data deletion are built in. No Eivil account is required.',
    'eivil.settings.alt': 'Eivil settings with history and bookmarks',
    'eivil.closing.eyebrow': 'Lighter, one card at a time',
    'eivil.closing.title': 'We rebuilt how moving through the web should feel.',
    'eivil.closing.body': 'Browsing data stays on your device, and Eivil uses no developer analytics or advertising SDKs.',
    'eivil.closing.privacy': 'Read the privacy policy',
    'eivil.closing.support': 'Contact support',
  },
  ja: {
    'eivil.meta.description': 'Eivilは、カードのようなタブとウェブを邪魔しないフローティングドックを備えたiPhoneブラウザです。',
    'eivil.meta.title': 'Eivil - ウェブをカードのようにめくるブラウザ',
    'eivil.icon.alt': 'Eivilアプリアイコン',
    'eivil.hero.eyebrow': 'iPhoneのための空間型ウェブブラウザ',
    'eivil.hero.title': 'ウェブをカードのようにめくる。',
    'eivil.hero.lead': '開いたタブは一枚ずつ手に取る感覚で、フローティングドックはページに合わせて場所を空けます。',
    'eivil.proof.aria': 'Eivilの主な特長',
    'eivil.proof.cards': 'カード型タブ',
    'eivil.proof.dock': 'フローティングドック',
    'eivil.proof.local': '端末内保存',
    'eivil.heroStage.aria': 'Eivilのタブ画面',
    'eivil.dock.alt': 'ウェブページの上に浮かぶEivilのドック',
    'eivil.tabs.alt': 'カードのように重なるEivilのタブ一覧',
    'eivil.statement.eyebrow': 'タブとの新しい距離',
    'eivil.statement.title': 'リストではなく、空間。',
    'eivil.statement.body': 'すべてのタブを同じ大きさのカードとして並べ、指でなめらかに送りながら目的のページを手前へ。',
    'eivil.dock.eyebrow': 'ページを隠さない',
    'eivil.dock.title': 'ドックは浮かび、ウェブはそのまま。',
    'eivil.dock.body': '指の近くにありながら、キーボードやサイトの下部メニューが現れると自然に場所を譲ります。',
    'eivil.search.alt': 'Eivilの検索・アドレス入力画面',
    'eivil.search.eyebrow': 'アドレスと検索をひとつに',
    'eivil.search.title': '探す。貼る。すぐ移動。',
    'eivil.search.body': 'アドレス入力、ウェブ検索、開いているタブ、ブックマーク、履歴を一つの検索体験につなげます。',
    'eivil.library.eyebrow': '必要なブラウザの基本',
    'eivil.library.title': '残すものは残し、消すものは一度に。',
    'eivil.library.body': 'ブックマーク、履歴、セッション復元、閲覧データの削除に対応。Eivilアカウントは不要です。',
    'eivil.settings.alt': '履歴とブックマークを表示したEivil設定画面',
    'eivil.closing.eyebrow': '一枚ずつ、もっと軽やかに',
    'eivil.closing.title': 'ウェブを動かす感覚から作り直しました。',
    'eivil.closing.body': '閲覧データは端末内に保存され、開発者向け分析ツールや広告SDKは使用しません。',
    'eivil.closing.privacy': 'プライバシーポリシーを見る',
    'eivil.closing.support': 'お問い合わせ',
  },
  zh: {
    'eivil.meta.description': 'Eivil 是一款 iPhone 浏览器，拥有卡片式标签页和为网页让出空间的悬浮工具栏。',
    'eivil.meta.title': 'Eivil - 像翻卡片一样浏览网页',
    'eivil.icon.alt': 'Eivil 应用图标',
    'eivil.hero.eyebrow': '为 iPhone 打造的空间型浏览器',
    'eivil.hero.title': '像翻卡片一样浏览网页。',
    'eivil.hero.lead': '打开的标签页一张张触手可及，悬浮工具栏会根据网页内容自然让出空间。',
    'eivil.proof.aria': 'Eivil 核心特色',
    'eivil.proof.cards': '卡片式标签页',
    'eivil.proof.dock': '悬浮工具栏',
    'eivil.proof.local': '数据存储于设备',
    'eivil.heroStage.aria': 'Eivil 标签页界面',
    'eivil.dock.alt': '悬浮在网页上方的 Eivil 工具栏',
    'eivil.tabs.alt': '像卡片一样层叠的 Eivil 标签页',
    'eivil.statement.eyebrow': '与标签页保持新的距离',
    'eivil.statement.title': '不是列表，而是空间。',
    'eivil.statement.body': '将所有标签页展开为同样大小的卡片，用手指流畅翻动，把想看的页面带到眼前。',
    'eivil.dock.eyebrow': '不遮挡网页',
    'eivil.dock.title': '工具栏悬浮，网页保持完整。',
    'eivil.dock.body': '它始终触手可及；键盘或网站底部菜单出现时，又会自然让开。',
    'eivil.search.alt': 'Eivil 搜索和地址输入界面',
    'eivil.search.eyebrow': '地址与搜索合二为一',
    'eivil.search.title': '搜索、粘贴、立即前往。',
    'eivil.search.body': '地址输入、网页搜索、已打开标签页、书签和历史记录，汇聚为一种搜索体验。',
    'eivil.library.eyebrow': '浏览器必备功能',
    'eivil.library.title': '重要的留下，其余的一次清除。',
    'eivil.library.body': '支持书签、历史记录、会话恢复和浏览数据删除，无需 Eivil 账户。',
    'eivil.settings.alt': '显示历史记录和书签的 Eivil 设置界面',
    'eivil.closing.eyebrow': '一张一张，更加轻盈',
    'eivil.closing.title': '我们从浏览网页的手感开始重新设计。',
    'eivil.closing.body': '浏览数据保存在设备上，Eivil 不使用开发者分析工具或广告 SDK。',
    'eivil.closing.privacy': '查看隐私政策',
    'eivil.closing.support': '联系支持',
  },
  'zh-TW': {
    'eivil.meta.description': 'Eivil 是一款 iPhone 瀏覽器，擁有卡片式分頁與會為網頁讓出空間的懸浮工具列。',
    'eivil.meta.title': 'Eivil - 像翻卡片一樣瀏覽網頁',
    'eivil.icon.alt': 'Eivil App 圖示',
    'eivil.hero.eyebrow': '為 iPhone 打造的空間型瀏覽器',
    'eivil.hero.title': '像翻卡片一樣瀏覽網頁。',
    'eivil.hero.lead': '開啟的分頁一張張觸手可及，懸浮工具列會配合網頁內容自然讓出空間。',
    'eivil.proof.aria': 'Eivil 核心特色',
    'eivil.proof.cards': '卡片式分頁',
    'eivil.proof.dock': '懸浮工具列',
    'eivil.proof.local': '資料儲存於裝置',
    'eivil.heroStage.aria': 'Eivil 分頁介面',
    'eivil.dock.alt': '懸浮在網頁上方的 Eivil 工具列',
    'eivil.tabs.alt': '像卡片一樣堆疊的 Eivil 分頁',
    'eivil.statement.eyebrow': '與分頁保持新的距離',
    'eivil.statement.title': '不是清單，而是空間。',
    'eivil.statement.body': '將所有分頁展開成相同大小的卡片，用手指流暢翻動，把想看的頁面帶到眼前。',
    'eivil.dock.eyebrow': '不遮住網頁',
    'eivil.dock.title': '工具列懸浮，網頁保持完整。',
    'eivil.dock.body': '它始終觸手可及；鍵盤或網站底部選單出現時，又會自然讓開。',
    'eivil.search.alt': 'Eivil 搜尋與網址輸入介面',
    'eivil.search.eyebrow': '網址與搜尋合而為一',
    'eivil.search.title': '搜尋、貼上、立即前往。',
    'eivil.search.body': '網址輸入、網頁搜尋、已開啟分頁、書籤與瀏覽記錄，匯聚成一種搜尋體驗。',
    'eivil.library.eyebrow': '瀏覽器必備功能',
    'eivil.library.title': '重要的留下，其餘的一次清除。',
    'eivil.library.body': '支援書籤、瀏覽記錄、工作階段還原與瀏覽資料刪除，不需要 Eivil 帳號。',
    'eivil.settings.alt': '顯示瀏覽記錄與書籤的 Eivil 設定介面',
    'eivil.closing.eyebrow': '一張一張，更加輕盈',
    'eivil.closing.title': '我們從瀏覽網頁的手感開始重新設計。',
    'eivil.closing.body': '瀏覽資料保存在裝置上，Eivil 不使用開發者分析工具或廣告 SDK。',
    'eivil.closing.privacy': '查看隱私權政策',
    'eivil.closing.support': '聯絡支援',
  },
  fr: {
    'eivil.meta.description': 'Eivil est un navigateur iPhone avec des onglets en cartes et un dock flottant qui laisse toute sa place au Web.',
    'eivil.meta.title': 'Eivil - Parcourez le Web comme des cartes',
    'eivil.icon.alt': 'Icône de l’app Eivil',
    'eivil.hero.eyebrow': 'Un navigateur spatial pour iPhone',
    'eivil.hero.title': 'Faites défiler le Web comme des cartes.',
    'eivil.hero.lead': 'Chaque onglet devient une carte tangible, tandis que le dock flottant laisse naturellement place à la page.',
    'eivil.proof.aria': 'Points forts d’Eivil',
    'eivil.proof.cards': 'Onglets en cartes',
    'eivil.proof.dock': 'Dock flottant',
    'eivil.proof.local': 'Données sur l’appareil',
    'eivil.heroStage.aria': 'Interface des onglets Eivil',
    'eivil.dock.alt': 'Dock flottant Eivil au-dessus d’une page Web',
    'eivil.tabs.alt': 'Onglets Eivil empilés comme des cartes',
    'eivil.statement.eyebrow': 'Une nouvelle distance avec vos onglets',
    'eivil.statement.title': 'Un espace, pas une liste.',
    'eivil.statement.body': 'Déployez chaque onglet en carte de même taille, puis faites-les glisser pour amener la page voulue au premier plan.',
    'eivil.dock.eyebrow': 'Sans masquer la page',
    'eivil.dock.title': 'Le dock flotte. Le Web reste entier.',
    'eivil.dock.body': 'Toujours à portée de doigt, il se déplace naturellement quand le clavier ou le menu inférieur d’un site apparaît.',
    'eivil.search.alt': 'Interface de recherche et d’adresse Eivil',
    'eivil.search.eyebrow': 'Adresse et recherche réunies',
    'eivil.search.title': 'Cherchez. Collez. Partez.',
    'eivil.search.body': 'Adresses, recherche Web, onglets ouverts, favoris et historique se retrouvent dans une seule expérience.',
    'eivil.library.eyebrow': 'Les essentiels du navigateur',
    'eivil.library.title': 'Gardez l’essentiel. Effacez le reste.',
    'eivil.library.body': 'Favoris, historique, restauration de session et suppression des données sont intégrés. Aucun compte Eivil n’est requis.',
    'eivil.settings.alt': 'Réglages Eivil avec historique et favoris',
    'eivil.closing.eyebrow': 'Plus léger, carte après carte',
    'eivil.closing.title': 'Nous avons repensé la sensation de parcourir le Web.',
    'eivil.closing.body': 'Les données de navigation restent sur votre appareil. Eivil n’utilise aucun outil d’analyse développeur ni SDK publicitaire.',
    'eivil.closing.privacy': 'Lire la politique de confidentialité',
    'eivil.closing.support': 'Contacter l’assistance',
  },
  es: {
    'eivil.meta.description': 'Eivil es un navegador para iPhone con pestañas en forma de tarjetas y un dock flotante que deja espacio a la web.',
    'eivil.meta.title': 'Eivil - Navega por la web como si fueran tarjetas',
    'eivil.icon.alt': 'Icono de la app Eivil',
    'eivil.hero.eyebrow': 'Un navegador espacial para iPhone',
    'eivil.hero.title': 'Desliza la web como si fueran tarjetas.',
    'eivil.hero.lead': 'Cada pestaña se siente como una tarjeta tangible, mientras el dock flotante deja sitio a la página.',
    'eivil.proof.aria': 'Funciones principales de Eivil',
    'eivil.proof.cards': 'Pestañas en tarjetas',
    'eivil.proof.dock': 'Dock flotante',
    'eivil.proof.local': 'Datos en el dispositivo',
    'eivil.heroStage.aria': 'Interfaz de pestañas de Eivil',
    'eivil.dock.alt': 'Dock flotante de Eivil sobre una página web',
    'eivil.tabs.alt': 'Pestañas de Eivil apiladas como tarjetas',
    'eivil.statement.eyebrow': 'Una nueva distancia con tus pestañas',
    'eivil.statement.title': 'Espacio, no una lista.',
    'eivil.statement.body': 'Despliega cada pestaña como una tarjeta del mismo tamaño y deslízalas para traer al frente la página que buscas.',
    'eivil.dock.eyebrow': 'Sin tapar la página',
    'eivil.dock.title': 'El dock flota. La web queda completa.',
    'eivil.dock.body': 'Permanece al alcance y se aparta con naturalidad cuando aparecen el teclado o el menú inferior de un sitio.',
    'eivil.search.alt': 'Interfaz de búsqueda y dirección de Eivil',
    'eivil.search.eyebrow': 'Dirección y búsqueda, juntas',
    'eivil.search.title': 'Busca. Pega. Entra.',
    'eivil.search.body': 'Direcciones, búsquedas web, pestañas abiertas, marcadores e historial se unen en una sola experiencia.',
    'eivil.library.eyebrow': 'Lo esencial de un navegador',
    'eivil.library.title': 'Guarda lo importante. Borra el resto.',
    'eivil.library.body': 'Incluye marcadores, historial, restauración de sesión y borrado de datos. No necesitas una cuenta de Eivil.',
    'eivil.settings.alt': 'Ajustes de Eivil con historial y marcadores',
    'eivil.closing.eyebrow': 'Más ligero, tarjeta a tarjeta',
    'eivil.closing.title': 'Rediseñamos la sensación de moverse por la web.',
    'eivil.closing.body': 'Los datos de navegación permanecen en tu dispositivo. Eivil no usa analíticas para desarrolladores ni SDK publicitarios.',
    'eivil.closing.privacy': 'Leer la política de privacidad',
    'eivil.closing.support': 'Contactar con soporte',
  },
};

const EIVIL_PRIVACY_TRANSLATIONS = {
  ko: {
    'eivilPrivacy.meta.description':
      'Eivil은 개발자에게 개인정보나 탐색 데이터를 전송하지 않습니다. 브라우징 기록, 북마크, 탭 세션과 웹사이트 데이터는 기기 내에 저장됩니다.',
    'eivilPrivacy.meta.title': 'Eivil 개인정보 처리방침',
    'eivilPrivacy.hero.eyebrow': '개인정보 처리방침',
    'eivilPrivacy.hero.title': 'Eivil은 탐색 데이터를 개발자에게 전송하지 않습니다.',
    'eivilPrivacy.hero.lead': '방문 기록, 북마크, 열린 탭과 웹사이트 데이터는 사용자의 기기 안에 저장됩니다.',
    'eivilPrivacy.summary.aria': '개인정보 요약',
    'eivilPrivacy.summary.collect.title': '개발자 수집 없음',
    'eivilPrivacy.summary.collect.body':
      'Eivil은 개인정보, 탐색 기록 또는 사용 분석 정보를 개발자 서버로 수집하지 않습니다.',
    'eivilPrivacy.summary.local.title': '기기 내 저장',
    'eivilPrivacy.summary.local.body':
      '탭, 방문 기록, 북마크, 쿠키와 캐시는 브라우징 기능을 위해 기기 안에 저장됩니다.',
    'eivilPrivacy.summary.thirdParty.title': '웹사이트와 직접 통신',
    'eivilPrivacy.summary.thirdParty.body':
      '입력한 주소와 검색어는 사용자가 선택한 웹사이트 또는 검색 제공자로 직접 전송됩니다.',
    'eivilPrivacy.policy.title': 'Eivil 개인정보 처리방침',
    'eivilPrivacy.operator.title': '운영자',
    'eivilPrivacy.operator.body':
      'Eivil은 skyepodium이 제공하는 iPhone, iPad와 Android용 모바일 웹 브라우저입니다. 이 방침은 Eivil 앱에서 개발자가 처리하는 정보에 적용됩니다.',
    'eivilPrivacy.collection.title': '개발자가 수집하는 정보',
    'eivilPrivacy.collection.body':
      'Eivil은 이름, 이메일, 연락처, 위치, 기기 식별자, 탐색 기록 또는 사용 분석 정보를 개발자에게 전송하거나 수집하지 않습니다. 계정 생성도 요구하지 않습니다.',
    'eivilPrivacy.local.title': '기기에 저장되는 정보',
    'eivilPrivacy.local.body':
      '브라우징 기능과 앱 재실행 후 복원을 위해 다음 정보가 사용자의 기기에 저장될 수 있습니다.',
    'eivilPrivacy.local.item.tabs': '열린 탭과 최근 닫은 탭(최대 10개)의 제목과 주소, 현재 선택된 탭',
    'eivilPrivacy.local.item.library': '방문 기록, 북마크, 저장된 사이트 아이콘',
    'eivilPrivacy.local.item.website':
      '쿠키, 캐시, 로컬 저장소와 기타 웹사이트 데이터(iPhone과 iPad에서는 WebKit이, Android에서는 Android System WebView가 관리합니다)',
    'eivilPrivacy.local.item.settings': '언어와 앱 동작에 필요한 설정',
    'eivilPrivacy.local.backup':
      'Android에서 기기 백업을 켜 두면 열린 탭, 최근 닫은 탭, 방문 기록, 북마크와 설정이 기기 백업과 새 기기로의 이전에 포함될 수 있습니다. 로그인 상태가 담긴 쿠키와 기타 웹사이트 데이터는 백업에서 제외됩니다. 백업은 기기 설정에서 끌 수 있으며, 개발자는 백업 내용에 접근하지 않습니다.',
    'eivilPrivacy.network.title': '인터넷 연결과 제3자 웹사이트',
    'eivilPrivacy.network.body':
      'Eivil은 사용자가 입력하거나 선택한 웹주소에 연결합니다. 웹페이지를 열면 주소, 네트워크 주소, 브라우저가 보내는 표준 요청 정보가 해당 웹사이트에 전달될 수 있으며, Android에서는 Android System WebView가 요청에 앱 식별자(dev.eivil.mobile)를 함께 보낼 수 있습니다. 검색어는 설정에서 고른 검색 제공자에게 전달됩니다. 기본 검색 제공자는 기기의 지역에 따라 다르며(대부분의 지역은 Google, 한국은 NAVER, 중국 본토는 Baidu) 설정에서 바꿀 수 있습니다. 검색어 추천이 켜져 있으면(기본값) 주소창에 입력하는 동안 입력한 내용이 추천 검색어를 보여 주기 위해 선택한 검색 제공자에게 전송됩니다. 이 기능은 NAVER, Yahoo! JAPAN, DuckDuckGo에서만 동작하며, 웹 주소로 보이는 글자는 전송되지 않습니다. 설정 > 검색 엔진에서 끌 수 있습니다. 이러한 제3자의 정보 처리는 각 웹사이트와 검색 제공자의 개인정보 처리방침을 따릅니다.',
    'eivilPrivacy.sharing.title': '공유와 클립보드',
    'eivilPrivacy.sharing.body':
      '공유 기능은 사용자가 선택한 주소를 기기의 공유 화면으로 전달합니다. 붙여넣기는 사용자가 해당 기능을 선택했을 때 클립보드의 텍스트를 기기에서 읽습니다. Eivil은 이 정보를 개발자에게 전송하지 않습니다.',
    'eivilPrivacy.permissions.title':
      '카메라, 마이크, 위치와 파일',
    'eivilPrivacy.permissions.body':
      '방문한 웹사이트가 카메라, 마이크 또는 위치를 요청할 수 있으며, 기기나 Eivil이 먼저 허용 여부를 묻습니다. Android 앱에서는 Eivil이 어느 웹사이트의 요청인지 알려 주고, 앱에 아직 권한이 없으면 기기가 한 번 더 묻습니다. 허용하면 그 정보는 해당 웹사이트로만 전달되고 개발자에게는 전송되지 않습니다. 웹사이트에는 사용자가 직접 고른 파일만 올라가며, 다운로드한 파일과 사진 보관함에 저장하기로 고른 이미지는 기기에 저장됩니다.',
    'eivilPrivacy.tracking.title': '광고, 분석 및 추적',
    'eivilPrivacy.tracking.body':
      'Eivil에는 개발자가 운영하는 광고 SDK, 분석 SDK 또는 사용자 추적 도구가 포함되어 있지 않습니다. 방문한 웹사이트는 자체 광고, 분석 또는 추적 기술을 사용할 수 있습니다.',
    'eivilPrivacy.delete.title': '정보 삭제',
    'eivilPrivacy.delete.body':
      '설정의 브라우징 데이터 지우기를 사용하면 방문 기록, 최근 닫은 탭, 쿠키, 캐시와 기타 웹사이트 데이터를 삭제할 수 있습니다. 북마크는 앱에서 개별적으로 삭제할 수 있습니다. 앱을 삭제하면 Eivil이 기기에 저장한 정보도 함께 삭제됩니다.',
    'eivilPrivacy.children.title': '아동의 개인정보',
    'eivilPrivacy.children.body':
      'Eivil은 아동을 포함한 사용자로부터 개인정보를 개발자에게 의도적으로 수집하지 않습니다. 방문한 웹사이트에는 각 사이트의 연령 요건과 개인정보 처리방침이 적용됩니다.',
    'eivilPrivacy.changes.title': '처리방침 변경',
    'eivilPrivacy.changes.body':
      'Eivil의 정보 처리 방식이 변경되면 이 페이지의 내용과 시행일을 업데이트합니다.',
    'eivilPrivacy.contact.title': '문의',
    'eivilPrivacy.contact.body': '개인정보 처리방침에 관한 문의는 이메일로 보내 주세요.',
    'eivilPrivacy.updated':
      '시행일: 2026년 12월 31일',
    'eivilPrivacy.backCta': 'Eivil 소개로 돌아가기',
  },
  en: {
    'eivilPrivacy.meta.description':
      'Eivil does not send personal information or browsing data to the developer. History, bookmarks, tab sessions, and website data stay on your device.',
    'eivilPrivacy.meta.title': 'Eivil Privacy Policy',
    'eivilPrivacy.hero.eyebrow': 'Privacy Policy',
    'eivilPrivacy.hero.title': 'Eivil does not send your browsing data to the developer.',
    'eivilPrivacy.hero.lead': 'History, bookmarks, open tabs, and website data are stored on your device.',
    'eivilPrivacy.summary.aria': 'Privacy summary',
    'eivilPrivacy.summary.collect.title': 'No developer collection',
    'eivilPrivacy.summary.collect.body':
      'Eivil does not collect personal information, browsing history, or usage analytics on developer servers.',
    'eivilPrivacy.summary.local.title': 'Stored on your device',
    'eivilPrivacy.summary.local.body':
      'Tabs, history, bookmarks, cookies, and caches are stored on your device to provide browsing features.',
    'eivilPrivacy.summary.thirdParty.title': 'Direct website connections',
    'eivilPrivacy.summary.thirdParty.body':
      'Addresses and searches go directly to the website or search provider you choose.',
    'eivilPrivacy.policy.title': 'Eivil Privacy Policy',
    'eivilPrivacy.operator.title': 'Operator',
    'eivilPrivacy.operator.body':
      'Eivil is a mobile web browser for iPhone, iPad, and Android provided by skyepodium. This policy covers information handled by the developer through the Eivil app.',
    'eivilPrivacy.collection.title': 'Information collected by the developer',
    'eivilPrivacy.collection.body':
      'Eivil does not transmit or collect your name, email address, contacts, location, device identifiers, browsing history, or usage analytics for the developer. No account is required.',
    'eivilPrivacy.local.title': 'Information stored on your device',
    'eivilPrivacy.local.body':
      'The following information may be stored on your device to provide browsing features and restore the app after relaunch:',
    'eivilPrivacy.local.item.tabs': 'Titles and addresses of open tabs and of up to 10 recently closed tabs, and the currently selected tab',
    'eivilPrivacy.local.item.library': 'Browsing history, bookmarks, and saved site icons',
    'eivilPrivacy.local.item.website':
      'Cookies, caches, local storage, and other website data, managed by WebKit on iPhone and iPad and by Android System WebView on Android',
    'eivilPrivacy.local.item.settings': 'Language and settings required for app behavior',
    'eivilPrivacy.local.backup':
      'On Android, if device backup is on, your open tabs, recently closed tabs, history, bookmarks, and settings may be included in your device backup and in transfers to a new device. Cookies, which hold sign-in sessions, and other website data are excluded. You can turn backup off in your device settings, and the developer has no access to backup contents.',
    'eivilPrivacy.network.title': 'Internet connections and third-party websites',
    'eivilPrivacy.network.body':
      'Eivil connects to web addresses you enter or select. When you open a page, its address, your network address, and standard browser request information may be sent to that website; on Android, Android System WebView may also include the app identifier (dev.eivil.mobile) in requests. Search terms are sent to the search provider chosen in Settings. The default depends on your device region (Google in most regions, NAVER in Korea, Baidu in mainland China), and you can change it in Settings. While Search Suggestions is on (the default), what you type in the address bar is sent to the chosen search provider as you type, to show suggested searches. This works only with NAVER, Yahoo! JAPAN, and DuckDuckGo; text that looks like a web address is not sent. You can turn it off in Settings > Search Engine. Third parties process this information under their own privacy policies.',
    'eivilPrivacy.sharing.title': 'Sharing and clipboard access',
    'eivilPrivacy.sharing.body':
      "Sharing passes the address you select to your device's share sheet. Paste reads clipboard text on your device when you choose that action. Eivil does not send this information to the developer.",
    'eivilPrivacy.permissions.title':
      'Camera, microphone, location, and files',
    'eivilPrivacy.permissions.body':
      'A website you visit may ask for the camera, microphone, or location, and you are asked first. In the Android app, Eivil tells you which website is asking, and if the app does not have the permission yet, your device asks once more. If you allow it, that information goes only to that website, never to the developer. Only files you choose are uploaded to websites, and downloaded files and images you choose to save to your photo library are stored on your device.',
    'eivilPrivacy.tracking.title': 'Advertising, analytics, and tracking',
    'eivilPrivacy.tracking.body':
      'Eivil contains no developer-operated advertising SDK, analytics SDK, or user-tracking tool. Websites you visit may use their own advertising, analytics, or tracking technologies.',
    'eivilPrivacy.delete.title': 'Deleting information',
    'eivilPrivacy.delete.body':
      'Clear Browsing Data in Settings removes history, recently closed tabs, cookies, caches, and other website data. You can delete bookmarks individually in the app. Deleting Eivil also deletes information the app stored on your device.',
    'eivilPrivacy.children.title': "Children's privacy",
    'eivilPrivacy.children.body':
      'Eivil does not intentionally collect personal information for the developer from any user, including children. Websites you visit apply their own age requirements and privacy policies.',
    'eivilPrivacy.changes.title': 'Changes to this policy',
    'eivilPrivacy.changes.body':
      'If the way Eivil handles information changes, we will update this page and its effective date.',
    'eivilPrivacy.contact.title': 'Contact',
    'eivilPrivacy.contact.body': 'Email us with questions about this Privacy Policy.',
    'eivilPrivacy.updated':
      'Effective date: December 31, 2026',
    'eivilPrivacy.backCta': 'Back to Eivil',
  },
  ja: {
    'eivilPrivacy.meta.description':
      'Eivilは個人情報や閲覧データを開発者へ送信しません。履歴、ブックマーク、タブセッション、ウェブサイトデータは端末内に保存されます。',
    'eivilPrivacy.meta.title': 'Eivil プライバシーポリシー',
    'eivilPrivacy.hero.eyebrow': 'プライバシーポリシー',
    'eivilPrivacy.hero.title': 'Eivilは閲覧データを開発者へ送信しません。',
    'eivilPrivacy.hero.lead': '履歴、ブックマーク、開いているタブ、ウェブサイトデータは端末内に保存されます。',
    'eivilPrivacy.summary.aria': 'プライバシーの概要',
    'eivilPrivacy.summary.collect.title': '開発者による収集なし',
    'eivilPrivacy.summary.collect.body':
      'Eivilは個人情報、閲覧履歴、利用状況分析を開発者のサーバーに収集しません。',
    'eivilPrivacy.summary.local.title': '端末内に保存',
    'eivilPrivacy.summary.local.body':
      'タブ、履歴、ブックマーク、Cookie、キャッシュは閲覧機能のため端末内に保存されます。',
    'eivilPrivacy.summary.thirdParty.title': 'ウェブサイトへ直接接続',
    'eivilPrivacy.summary.thirdParty.body':
      '入力したアドレスと検索語句は、選択したウェブサイトまたは検索プロバイダへ直接送信されます。',
    'eivilPrivacy.policy.title': 'Eivil プライバシーポリシー',
    'eivilPrivacy.operator.title': '運営者',
    'eivilPrivacy.operator.body':
      'EivilはskyepodiumがiPhone、iPad、Android向けに提供するモバイルウェブブラウザです。本ポリシーはEivilアプリを通じて開発者が取り扱う情報に適用されます。',
    'eivilPrivacy.collection.title': '開発者が収集する情報',
    'eivilPrivacy.collection.body':
      'Eivilは氏名、メールアドレス、連絡先、位置情報、端末識別子、閲覧履歴、利用状況分析を開発者へ送信または収集しません。アカウントも不要です。',
    'eivilPrivacy.local.title': '端末に保存される情報',
    'eivilPrivacy.local.body':
      '閲覧機能とアプリ再起動後の復元のため、次の情報が端末に保存される場合があります。',
    'eivilPrivacy.local.item.tabs': '開いているタブと最近閉じたタブ（最大10件）のタイトルとアドレス、現在選択中のタブ',
    'eivilPrivacy.local.item.library': '閲覧履歴、ブックマーク、保存されたサイトアイコン',
    'eivilPrivacy.local.item.website':
      'Cookie、キャッシュ、ローカルストレージなどのウェブサイトデータ（iPhoneとiPadではWebKit、AndroidではAndroid System WebViewが管理）',
    'eivilPrivacy.local.item.settings': '言語およびアプリの動作に必要な設定',
    'eivilPrivacy.local.backup':
      'Androidで端末のバックアップを有効にしている場合、開いているタブ、最近閉じたタブ、履歴、ブックマーク、設定が端末のバックアップや新しい端末への移行に含まれることがあります。ログイン状態を保持するCookieやその他のウェブサイトデータはバックアップから除外されます。バックアップは端末の設定でオフにでき、開発者がバックアップの内容にアクセスすることはありません。',
    'eivilPrivacy.network.title': 'インターネット接続と第三者ウェブサイト',
    'eivilPrivacy.network.body':
      'Eivilは入力または選択したウェブアドレスへ接続します。ページを開くと、アドレス、ネットワークアドレス、ブラウザの標準的なリクエスト情報がそのサイトへ送信される場合があり、AndroidではAndroid System WebViewがリクエストにアプリ識別子（dev.eivil.mobile）を含めることがあります。検索語句は設定で選んだ検索プロバイダへ送信されます。既定の検索プロバイダは端末の地域によって異なり（多くの地域ではGoogle、韓国ではNAVER、中国本土ではBaidu）、設定で変更できます。「検索候補」がオン（既定）のときは、検索候補を表示するため、アドレスバーに入力中の内容が選んだ検索プロバイダへ送信されます。この機能はNAVER、Yahoo! JAPAN、DuckDuckGoでのみ動作し、ウェブアドレスと見なされる内容は送信されません。「設定」>「検索エンジン」でオフにできます。第三者による情報処理には各社のプライバシーポリシーが適用されます。',
    'eivilPrivacy.sharing.title': '共有とクリップボード',
    'eivilPrivacy.sharing.body':
      '共有機能は選択したアドレスを端末の共有シートへ渡します。貼り付けは、その操作を選択したときに端末上のクリップボード文字列を読み取ります。Eivilはこの情報を開発者へ送信しません。',
    'eivilPrivacy.permissions.title':
      'カメラ、マイク、位置情報、ファイル',
    'eivilPrivacy.permissions.body':
      '閲覧中のウェブサイトがカメラ、マイク、位置情報を求めることがあり、その前に端末またはEivilが許可を確認します。Androidアプリでは、どのウェブサイトが求めているのかをEivilが表示し、アプリにまだ権限がない場合は端末がもう一度確認します。許可した情報はそのウェブサイトにのみ送られ、開発者へは送信されません。ウェブサイトへアップロードされるのは自分で選んだファイルのみで、ダウンロードしたファイルと写真ライブラリへの保存を選んだ画像は端末に保存されます。',
    'eivilPrivacy.tracking.title': '広告、分析、トラッキング',
    'eivilPrivacy.tracking.body':
      'Eivilには開発者が運用する広告SDK、分析SDK、ユーザー追跡ツールは含まれません。閲覧したウェブサイトは独自の広告、分析、追跡技術を使用する場合があります。',
    'eivilPrivacy.delete.title': '情報の削除',
    'eivilPrivacy.delete.body':
      '設定の「ブラウジングデータを消去」で履歴、最近閉じたタブ、Cookie、キャッシュなどのウェブサイトデータを削除できます。ブックマークはアプリ内で個別に削除できます。Eivilを削除すると、アプリが端末に保存した情報も削除されます。',
    'eivilPrivacy.children.title': '子どものプライバシー',
    'eivilPrivacy.children.body':
      'Eivilは子どもを含む利用者から、開発者のために個人情報を意図的に収集しません。閲覧先には各サイトの年齢要件とプライバシーポリシーが適用されます。',
    'eivilPrivacy.changes.title': '本ポリシーの変更',
    'eivilPrivacy.changes.body': 'Eivilの情報処理方法が変わる場合は、このページの内容と発効日を更新します。',
    'eivilPrivacy.contact.title': 'お問い合わせ',
    'eivilPrivacy.contact.body': '本プライバシーポリシーに関するご質問はメールでお問い合わせください。',
    'eivilPrivacy.updated':
      '発効日：2026年12月31日',
    'eivilPrivacy.backCta': 'Eivil の紹介へ戻る',
  },
  zh: {
    'eivilPrivacy.meta.description':
      'Eivil 不会将个人信息或浏览数据发送给开发者。历史记录、书签、标签页会话和网站数据保存在设备上。',
    'eivilPrivacy.meta.title': 'Eivil 隐私政策',
    'eivilPrivacy.hero.eyebrow': '隐私政策',
    'eivilPrivacy.hero.title': 'Eivil 不会将浏览数据发送给开发者。',
    'eivilPrivacy.hero.lead': '历史记录、书签、打开的标签页和网站数据保存在您的设备上。',
    'eivilPrivacy.summary.aria': '隐私摘要',
    'eivilPrivacy.summary.collect.title': '开发者不收集数据',
    'eivilPrivacy.summary.collect.body': 'Eivil 不会在开发者服务器上收集个人信息、浏览历史或使用分析数据。',
    'eivilPrivacy.summary.local.title': '保存在设备上',
    'eivilPrivacy.summary.local.body': '标签页、历史记录、书签、Cookie 和缓存会为浏览功能保存在设备上。',
    'eivilPrivacy.summary.thirdParty.title': '直接连接网站',
    'eivilPrivacy.summary.thirdParty.body': '输入的地址和搜索词会直接发送到您选择的网站或搜索服务商。',
    'eivilPrivacy.policy.title': 'Eivil 隐私政策',
    'eivilPrivacy.operator.title': '运营者',
    'eivilPrivacy.operator.body':
      'Eivil 是由 skyepodium 提供、适用于 iPhone、iPad 和 Android 的手机网页浏览器。本政策适用于开发者通过 Eivil App 处理的信息。',
    'eivilPrivacy.collection.title': '开发者收集的信息',
    'eivilPrivacy.collection.body':
      'Eivil 不会向开发者发送或收集您的姓名、电子邮件、联系人、位置、设备标识符、浏览历史或使用分析数据，也不要求创建账户。',
    'eivilPrivacy.local.title': '设备上存储的信息',
    'eivilPrivacy.local.body': '为了提供浏览功能并在重新启动后恢复 App，以下信息可能存储在您的设备上。',
    'eivilPrivacy.local.item.tabs': '打开的标签页和最近关闭的标签页（最多 10 个）的标题和地址，以及当前选择的标签页',
    'eivilPrivacy.local.item.library': '浏览历史、书签和保存的网站图标',
    'eivilPrivacy.local.item.website':
      'Cookie、缓存、本地存储和其他网站数据（在 iPhone 和 iPad 上由 WebKit 管理，在 Android 上由 Android System WebView 管理）',
    'eivilPrivacy.local.item.settings': '语言和 App 运行所需的设置',
    'eivilPrivacy.local.backup':
      '在 Android 上，如果开启了设备备份，打开的标签页、最近关闭的标签页、历史记录、书签和设置可能会包含在设备备份以及迁移到新设备的数据中。保存登录状态的 Cookie 和其他网站数据不会包含在备份中。您可以在设备设置中关闭备份，开发者无法访问备份内容。',
    'eivilPrivacy.network.title': '互联网连接和第三方网站',
    'eivilPrivacy.network.body':
      'Eivil 会连接您输入或选择的网址。打开网页时，该地址、您的网络地址和浏览器发送的标准请求信息可能会传给相应网站；在 Android 上，Android System WebView 还可能在请求中附带应用标识符（dev.eivil.mobile）。搜索词会发送给您在设置中选择的搜索服务商。默认搜索服务商因设备所在地区而异（大多数地区为 Google，韩国为 NAVER，中国大陆为百度），可在设置中更改。开启“搜索建议”（默认开启）时，您在地址栏输入的内容会在输入过程中发送给所选的搜索服务商，以显示搜索建议。此功能仅适用于 NAVER、Yahoo! JAPAN 和 DuckDuckGo；看起来像网址的内容不会发送。可在“设置”>“搜索引擎”中关闭。第三方将根据其各自的隐私政策处理这些信息。',
    'eivilPrivacy.sharing.title': '分享和剪贴板',
    'eivilPrivacy.sharing.body':
      '分享功能会将您选择的地址传给设备的分享面板。只有当您选择粘贴操作时，App 才会读取设备剪贴板中的文本。Eivil 不会将这些信息发送给开发者。',
    'eivilPrivacy.permissions.title':
      '相机、麦克风、位置和文件',
    'eivilPrivacy.permissions.body':
      '您访问的网站可能请求使用相机、麦克风或位置，使用前，设备或 Eivil 会先征求您的同意。在 Android App 中，Eivil 会告诉您是哪个网站在请求；如果 App 尚未获得相应权限，设备会再次询问。若您允许，这些信息只会传给该网站，不会发送给开发者。只有您亲自选择的文件才会上传到网站；下载的文件以及您选择存入照片图库的图片会保存在设备上。',
    'eivilPrivacy.tracking.title': '广告、分析和跟踪',
    'eivilPrivacy.tracking.body':
      'Eivil 不包含由开发者运营的广告 SDK、分析 SDK 或用户跟踪工具。您访问的网站可能使用自己的广告、分析或跟踪技术。',
    'eivilPrivacy.delete.title': '删除信息',
    'eivilPrivacy.delete.body':
      '在设置中使用“清除浏览数据”可删除历史记录、最近关闭的标签页、Cookie、缓存和其他网站数据。书签可在 App 中逐个删除。删除 Eivil 也会删除该 App 在设备上存储的信息。',
    'eivilPrivacy.children.title': '儿童隐私',
    'eivilPrivacy.children.body':
      'Eivil 不会有意为开发者收集任何用户（包括儿童）的个人信息。您访问的网站适用其各自的年龄要求和隐私政策。',
    'eivilPrivacy.changes.title': '政策变更',
    'eivilPrivacy.changes.body': '如果 Eivil 处理信息的方式发生变化，我们会更新本页面内容和生效日期。',
    'eivilPrivacy.contact.title': '联系我们',
    'eivilPrivacy.contact.body': '如对本隐私政策有疑问，请发送电子邮件联系我们。',
    'eivilPrivacy.updated':
      '生效日期：2026年12月31日',
    'eivilPrivacy.backCta': '返回 Eivil 介绍',
  },
  'zh-TW': {
    'eivilPrivacy.meta.description':
      'Eivil 不會將個人資訊或瀏覽資料傳送給開發者。瀏覽記錄、書籤、分頁工作階段和網站資料會保存在裝置上。',
    'eivilPrivacy.meta.title': 'Eivil 隱私權政策',
    'eivilPrivacy.hero.eyebrow': '隱私權政策',
    'eivilPrivacy.hero.title': 'Eivil 不會將瀏覽資料傳送給開發者。',
    'eivilPrivacy.hero.lead': '瀏覽記錄、書籤、開啟的分頁和網站資料會保存在您的裝置上。',
    'eivilPrivacy.summary.aria': '隱私權摘要',
    'eivilPrivacy.summary.collect.title': '開發者不收集資料',
    'eivilPrivacy.summary.collect.body': 'Eivil 不會在開發者伺服器上收集個人資訊、瀏覽記錄或使用分析資料。',
    'eivilPrivacy.summary.local.title': '保存在裝置上',
    'eivilPrivacy.summary.local.body': '分頁、瀏覽記錄、書籤、Cookie 和快取會為瀏覽功能保存在裝置上。',
    'eivilPrivacy.summary.thirdParty.title': '直接連線網站',
    'eivilPrivacy.summary.thirdParty.body': '輸入的網址和搜尋詞會直接傳送到您選擇的網站或搜尋服務供應商。',
    'eivilPrivacy.policy.title': 'Eivil 隱私權政策',
    'eivilPrivacy.operator.title': '營運者',
    'eivilPrivacy.operator.body':
      'Eivil 是由 skyepodium 提供、適用於 iPhone、iPad 和 Android 的手機網頁瀏覽器。本政策適用於開發者透過 Eivil App 處理的資訊。',
    'eivilPrivacy.collection.title': '開發者收集的資訊',
    'eivilPrivacy.collection.body':
      'Eivil 不會向開發者傳送或收集您的姓名、電子郵件、聯絡人、位置、裝置識別碼、瀏覽記錄或使用分析資料，也不要求建立帳號。',
    'eivilPrivacy.local.title': '裝置上儲存的資訊',
    'eivilPrivacy.local.body': '為了提供瀏覽功能並在重新啟動後復原 App，以下資訊可能儲存在您的裝置上。',
    'eivilPrivacy.local.item.tabs': '開啟的分頁和最近關閉的分頁（最多 10 個）的標題和網址，以及目前選取的分頁',
    'eivilPrivacy.local.item.library': '瀏覽記錄、書籤和儲存的網站圖示',
    'eivilPrivacy.local.item.website':
      'Cookie、快取、本機儲存空間和其他網站資料（在 iPhone 和 iPad 上由 WebKit 管理，在 Android 上由 Android System WebView 管理）',
    'eivilPrivacy.local.item.settings': '語言和 App 運作所需的設定',
    'eivilPrivacy.local.backup':
      '在 Android 上，如果開啟了裝置備份，開啟的分頁、最近關閉的分頁、瀏覽記錄、書籤和設定可能會包含在裝置備份以及移轉到新裝置的資料中。保存登入狀態的 Cookie 和其他網站資料不會包含在備份中。您可以在裝置設定中關閉備份，開發者無法存取備份內容。',
    'eivilPrivacy.network.title': '網際網路連線和第三方網站',
    'eivilPrivacy.network.body':
      'Eivil 會連線到您輸入或選取的網址。開啟網頁時，該網址、您的網路位址和瀏覽器傳送的標準要求資訊可能會傳給該網站；在 Android 上，Android System WebView 也可能在要求中附上應用程式識別碼（dev.eivil.mobile）。搜尋詞會傳送給您在設定中選擇的搜尋服務供應商。預設搜尋服務供應商依裝置所在地區而異（多數地區為 Google，韓國為 NAVER，中國大陸為百度），可在設定中變更。開啟「搜尋建議」（預設開啟）時，您在網址列輸入的內容會在輸入過程中傳送給所選的搜尋服務供應商，以顯示搜尋建議。此功能僅適用於 NAVER、Yahoo! JAPAN 和 DuckDuckGo；看起來像網址的內容不會傳送。可在「設定」>「搜尋引擎」中關閉。第三方會依其各自的隱私權政策處理這些資訊。',
    'eivilPrivacy.sharing.title': '分享和剪貼簿',
    'eivilPrivacy.sharing.body':
      '分享功能會將您選取的網址傳給裝置的分享選單。只有在您選擇貼上操作時，App 才會讀取裝置剪貼簿中的文字。Eivil 不會將這些資訊傳送給開發者。',
    'eivilPrivacy.permissions.title':
      '相機、麥克風、位置和檔案',
    'eivilPrivacy.permissions.body':
      '您造訪的網站可能要求使用相機、麥克風或位置，使用前，裝置或 Eivil 會先徵求您的同意。在 Android App 中，Eivil 會告訴您是哪個網站提出要求；如果 App 尚未取得相應權限，裝置會再次詢問。若您允許，這些資訊只會傳給該網站，不會傳送給開發者。只有您親自選取的檔案才會上傳到網站；下載的檔案以及您選擇存入照片圖庫的圖片會儲存在裝置上。',
    'eivilPrivacy.tracking.title': '廣告、分析和追蹤',
    'eivilPrivacy.tracking.body':
      'Eivil 不包含由開發者營運的廣告 SDK、分析 SDK 或使用者追蹤工具。您造訪的網站可能使用自己的廣告、分析或追蹤技術。',
    'eivilPrivacy.delete.title': '刪除資訊',
    'eivilPrivacy.delete.body':
      '在設定中使用「清除瀏覽資料」可刪除瀏覽記錄、最近關閉的分頁、Cookie、快取和其他網站資料。書籤可在 App 中逐一刪除。刪除 Eivil 也會刪除該 App 在裝置上儲存的資訊。',
    'eivilPrivacy.children.title': '兒童隱私權',
    'eivilPrivacy.children.body':
      'Eivil 不會有意為開發者收集任何使用者（包括兒童）的個人資訊。您造訪的網站適用其各自的年齡要求和隱私權政策。',
    'eivilPrivacy.changes.title': '政策變更',
    'eivilPrivacy.changes.body': '如果 Eivil 處理資訊的方式發生變更，我們會更新本頁內容和生效日期。',
    'eivilPrivacy.contact.title': '聯絡我們',
    'eivilPrivacy.contact.body': '如對本隱私權政策有疑問，請傳送電子郵件與我們聯絡。',
    'eivilPrivacy.updated':
      '生效日期：2026年12月31日',
    'eivilPrivacy.backCta': '返回 Eivil 介紹',
  },
  fr: {
    'eivilPrivacy.meta.description':
      "Eivil n'envoie aucune information personnelle ni donnée de navigation au développeur. L'historique, les favoris, les sessions d'onglets et les données des sites restent sur votre appareil.",
    'eivilPrivacy.meta.title': 'Politique de confidentialité Eivil',
    'eivilPrivacy.hero.eyebrow': 'Politique de confidentialité',
    'eivilPrivacy.hero.title': "Eivil n'envoie pas vos données de navigation au développeur.",
    'eivilPrivacy.hero.lead':
      "L'historique, les favoris, les onglets ouverts et les données des sites sont stockés sur votre appareil.",
    'eivilPrivacy.summary.aria': 'Résumé de la confidentialité',
    'eivilPrivacy.summary.collect.title': 'Aucune collecte par le développeur',
    'eivilPrivacy.summary.collect.body':
      "Eivil ne collecte aucune information personnelle, historique de navigation ou donnée d'analyse sur les serveurs du développeur.",
    'eivilPrivacy.summary.local.title': "Stockage sur l'appareil",
    'eivilPrivacy.summary.local.body':
      "Les onglets, l'historique, les favoris, les cookies et les caches sont stockés sur votre appareil pour permettre la navigation.",
    'eivilPrivacy.summary.thirdParty.title': 'Connexion directe aux sites',
    'eivilPrivacy.summary.thirdParty.body':
      "Les adresses et recherches sont envoyées directement au site ou au moteur de recherche que vous choisissez.",
    'eivilPrivacy.policy.title': 'Politique de confidentialité Eivil',
    'eivilPrivacy.operator.title': 'Exploitant',
    'eivilPrivacy.operator.body':
      "Eivil est un navigateur web mobile pour iPhone, iPad et Android proposé par skyepodium. Cette politique couvre les informations traitées par le développeur au moyen de l'app Eivil.",
    'eivilPrivacy.collection.title': 'Informations collectées par le développeur',
    'eivilPrivacy.collection.body':
      "Eivil ne transmet ni ne collecte pour le développeur votre nom, adresse e-mail, contacts, position, identifiants d'appareil, historique ou données d'utilisation. Aucun compte n'est requis.",
    'eivilPrivacy.local.title': "Informations stockées sur l'appareil",
    'eivilPrivacy.local.body':
      "Les informations suivantes peuvent être stockées sur votre appareil pour permettre la navigation et restaurer l'app après son redémarrage :",
    'eivilPrivacy.local.item.tabs': "Titres et adresses des onglets ouverts et des onglets récemment fermés (10 au maximum), et onglet actuellement sélectionné",
    'eivilPrivacy.local.item.library': 'Historique de navigation, favoris et icônes de sites enregistrées',
    'eivilPrivacy.local.item.website':
      'Cookies, caches, stockage local et autres données de sites, gérés par WebKit sur iPhone et iPad et par Android System WebView sur Android',
    'eivilPrivacy.local.item.settings': "Langue et réglages nécessaires au fonctionnement de l'app",
    'eivilPrivacy.local.backup':
      "Sur Android, si la sauvegarde de l'appareil est activée, vos onglets ouverts, vos onglets récemment fermés, votre historique, vos favoris et vos réglages peuvent être inclus dans la sauvegarde de l'appareil et lors d'un transfert vers un nouvel appareil. Les cookies, qui conservent vos connexions, et les autres données de sites en sont exclus. Vous pouvez désactiver la sauvegarde dans les réglages de l'appareil, et le développeur n'a pas accès à son contenu.",
    'eivilPrivacy.network.title': 'Connexions Internet et sites tiers',
    'eivilPrivacy.network.body':
      "Eivil se connecte aux adresses que vous saisissez ou sélectionnez. Lorsque vous ouvrez une page, son adresse, votre adresse réseau et les informations de requête standard du navigateur peuvent être envoyées au site ; sur Android, Android System WebView peut aussi inclure l'identifiant de l'app (dev.eivil.mobile) dans les requêtes. Les recherches sont envoyées au moteur choisi dans Réglages. Le moteur par défaut dépend de la région de l'appareil (Google dans la plupart des régions, NAVER en Corée, Baidu en Chine continentale) et peut être modifié dans Réglages. Lorsque Suggestions de recherche est activé (par défaut), le texte saisi dans la barre d’adresse est envoyé au moteur choisi pendant la saisie, pour afficher des suggestions. Cela ne fonctionne qu’avec NAVER, Yahoo! JAPAN et DuckDuckGo ; le texte qui ressemble à une adresse web n’est pas envoyé. Vous pouvez le désactiver dans Réglages > Moteur de recherche. Ces tiers traitent ces informations selon leurs propres politiques de confidentialité.",
    'eivilPrivacy.sharing.title': 'Partage et presse-papiers',
    'eivilPrivacy.sharing.body':
      "Le partage transmet l'adresse choisie au menu de partage de l'appareil. Coller lit le texte du presse-papiers sur votre appareil lorsque vous choisissez cette action. Eivil n'envoie pas ces informations au développeur.",
    'eivilPrivacy.permissions.title':
      'Caméra, micro, position et fichiers',
    'eivilPrivacy.permissions.body':
      "Un site visité peut demander l'accès à la caméra, au micro ou à la position, et votre accord vous est d'abord demandé. Dans l'app Android, Eivil vous indique quel site fait la demande et, si l'app n'a pas encore l'autorisation, l'appareil vous la demande à son tour. Si vous l'accordez, ces informations sont transmises uniquement à ce site, jamais au développeur. Seuls les fichiers que vous choisissez sont envoyés aux sites, et les fichiers téléchargés ainsi que les images que vous choisissez d'enregistrer dans la photothèque sont stockés sur votre appareil.",
    'eivilPrivacy.tracking.title': 'Publicité, analyse et suivi',
    'eivilPrivacy.tracking.body':
      "Eivil ne contient aucun SDK publicitaire, SDK d'analyse ou outil de suivi exploité par le développeur. Les sites visités peuvent utiliser leurs propres technologies de publicité, d'analyse ou de suivi.",
    'eivilPrivacy.delete.title': 'Suppression des informations',
    'eivilPrivacy.delete.body':
      "Effacer les données de navigation dans Réglages supprime l'historique, les onglets récemment fermés, les cookies, les caches et les autres données de sites. Les favoris peuvent être supprimés individuellement. Supprimer Eivil efface également les informations stockées par l'app sur votre appareil.",
    'eivilPrivacy.children.title': 'Confidentialité des enfants',
    'eivilPrivacy.children.body':
      "Eivil ne collecte intentionnellement aucune information personnelle pour le développeur, y compris auprès des enfants. Les sites visités appliquent leurs propres limites d'âge et politiques de confidentialité.",
    'eivilPrivacy.changes.title': 'Modifications de cette politique',
    'eivilPrivacy.changes.body':
      "Si la manière dont Eivil traite les informations change, nous mettrons à jour cette page et sa date d'entrée en vigueur.",
    'eivilPrivacy.contact.title': 'Contact',
    'eivilPrivacy.contact.body': 'Envoyez-nous un e-mail pour toute question concernant cette politique.',
    'eivilPrivacy.updated':
      "Date d'entrée en vigueur : 31 décembre 2026",
    'eivilPrivacy.backCta': 'Retour à Eivil',
  },
  es: {
    'eivilPrivacy.meta.description':
      'Eivil no envía información personal ni datos de navegación al desarrollador. El historial, los marcadores, las sesiones de pestañas y los datos de sitios permanecen en tu dispositivo.',
    'eivilPrivacy.meta.title': 'Política de privacidad de Eivil',
    'eivilPrivacy.hero.eyebrow': 'Política de privacidad',
    'eivilPrivacy.hero.title': 'Eivil no envía tus datos de navegación al desarrollador.',
    'eivilPrivacy.hero.lead':
      'El historial, los marcadores, las pestañas abiertas y los datos de sitios se almacenan en tu dispositivo.',
    'eivilPrivacy.summary.aria': 'Resumen de privacidad',
    'eivilPrivacy.summary.collect.title': 'Sin recopilación del desarrollador',
    'eivilPrivacy.summary.collect.body':
      'Eivil no recopila información personal, historial de navegación ni análisis de uso en servidores del desarrollador.',
    'eivilPrivacy.summary.local.title': 'Guardado en tu dispositivo',
    'eivilPrivacy.summary.local.body':
      'Las pestañas, el historial, los marcadores, las cookies y la caché se guardan en tu dispositivo para permitir la navegación.',
    'eivilPrivacy.summary.thirdParty.title': 'Conexión directa a sitios',
    'eivilPrivacy.summary.thirdParty.body':
      'Las direcciones y búsquedas se envían directamente al sitio o proveedor de búsqueda que elijas.',
    'eivilPrivacy.policy.title': 'Política de privacidad de Eivil',
    'eivilPrivacy.operator.title': 'Responsable',
    'eivilPrivacy.operator.body':
      'Eivil es un navegador web móvil para iPhone, iPad y Android ofrecido por skyepodium. Esta política cubre la información tratada por el desarrollador mediante la app Eivil.',
    'eivilPrivacy.collection.title': 'Información recopilada por el desarrollador',
    'eivilPrivacy.collection.body':
      'Eivil no transmite ni recopila para el desarrollador tu nombre, correo, contactos, ubicación, identificadores del dispositivo, historial ni análisis de uso. No requiere una cuenta.',
    'eivilPrivacy.local.title': 'Información almacenada en tu dispositivo',
    'eivilPrivacy.local.body':
      'La siguiente información puede guardarse en tu dispositivo para permitir la navegación y restaurar la app después de reiniciarla:',
    'eivilPrivacy.local.item.tabs': 'Títulos y direcciones de las pestañas abiertas y de las cerradas recientemente (10 como máximo), y pestaña seleccionada',
    'eivilPrivacy.local.item.library': 'Historial de navegación, marcadores e iconos de sitios guardados',
    'eivilPrivacy.local.item.website':
      'Cookies, cachés, almacenamiento local y otros datos de sitios, gestionados por WebKit en iPhone y iPad y por Android System WebView en Android',
    'eivilPrivacy.local.item.settings': 'Idioma y ajustes necesarios para el funcionamiento de la app',
    'eivilPrivacy.local.backup':
      'En Android, si la copia de seguridad del dispositivo está activada, tus pestañas abiertas, pestañas cerradas recientemente, historial, marcadores y ajustes pueden incluirse en la copia de seguridad y en la transferencia a un dispositivo nuevo. Las cookies, que guardan tus sesiones iniciadas, y otros datos de sitios quedan excluidos. Puedes desactivar la copia de seguridad en los ajustes del dispositivo, y el desarrollador no tiene acceso a su contenido.',
    'eivilPrivacy.network.title': 'Conexiones a Internet y sitios de terceros',
    'eivilPrivacy.network.body':
      'Eivil se conecta a las direcciones que escribes o seleccionas. Al abrir una página, su dirección, tu dirección de red y la información estándar de solicitud del navegador pueden enviarse al sitio; en Android, Android System WebView también puede incluir el identificador de la app (dev.eivil.mobile) en las solicitudes. Las búsquedas se envían al proveedor elegido en Ajustes. El predeterminado depende de la región del dispositivo (Google en la mayoría de las regiones, NAVER en Corea, Baidu en China continental) y puedes cambiarlo en Ajustes. Con Sugerencias de búsqueda activado (opción predeterminada), lo que escribes en la barra de direcciones se envía al proveedor elegido mientras escribes, para mostrar sugerencias. Solo funciona con NAVER, Yahoo! JAPAN y DuckDuckGo; el texto que parece una dirección web no se envía. Puedes desactivarlo en Ajustes > Motor de búsqueda. Esos terceros tratan la información según sus propias políticas de privacidad.',
    'eivilPrivacy.sharing.title': 'Compartir y portapapeles',
    'eivilPrivacy.sharing.body':
      'Compartir pasa la dirección seleccionada al menú de compartir del dispositivo. Pegar lee el texto del portapapeles en tu dispositivo cuando eliges esa acción. Eivil no envía esta información al desarrollador.',
    'eivilPrivacy.permissions.title':
      'Cámara, micrófono, ubicación y archivos',
    'eivilPrivacy.permissions.body':
      'Un sitio que visitas puede pedir la cámara, el micrófono o la ubicación, y primero se te pregunta. En la app de Android, Eivil te dice qué sitio lo pide y, si la app todavía no tiene el permiso, el dispositivo vuelve a preguntarte. Si lo permites, esa información solo va a ese sitio, nunca al desarrollador. Solo se suben a los sitios los archivos que eliges, y los archivos descargados y las imágenes que decides guardar en la fototeca se almacenan en tu dispositivo.',
    'eivilPrivacy.tracking.title': 'Publicidad, análisis y seguimiento',
    'eivilPrivacy.tracking.body':
      'Eivil no contiene SDK de publicidad, SDK de análisis ni herramientas de seguimiento operadas por el desarrollador. Los sitios visitados pueden usar sus propias tecnologías de publicidad, análisis o seguimiento.',
    'eivilPrivacy.delete.title': 'Eliminar información',
    'eivilPrivacy.delete.body':
      'Borrar datos de navegación en Ajustes elimina el historial, las pestañas cerradas recientemente, las cookies, las cachés y otros datos de sitios. Los marcadores pueden eliminarse individualmente. Al eliminar Eivil también se borra la información guardada por la app en tu dispositivo.',
    'eivilPrivacy.children.title': 'Privacidad infantil',
    'eivilPrivacy.children.body':
      'Eivil no recopila intencionadamente información personal para el desarrollador de ningún usuario, incluidos menores. Los sitios visitados aplican sus propios requisitos de edad y políticas de privacidad.',
    'eivilPrivacy.changes.title': 'Cambios en esta política',
    'eivilPrivacy.changes.body':
      'Si cambia la forma en que Eivil trata la información, actualizaremos esta página y su fecha de entrada en vigor.',
    'eivilPrivacy.contact.title': 'Contacto',
    'eivilPrivacy.contact.body': 'Envíanos un correo si tienes preguntas sobre esta Política de privacidad.',
    'eivilPrivacy.updated':
      'Fecha de entrada en vigor: 31 de diciembre de 2026',
    'eivilPrivacy.backCta': 'Volver a Eivil',
  },
};

const SITE_TRANSLATION_OVERRIDES = {
  de: {
    'home.meta.description': 'Eine statische Promotionsseite für Projekte und Services von skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Kleine Services, klare Interaktionen.',
    'home.hero.title': 'Klein gebaut,<br />auf Dauer verfeinert.',
    'home.hero.lead':
      'Ich entwickle und poliere Apps, Tools und kleine digitale Spielereien. Aktuell arbeite ich an <a href="./kitsnyang.html">Kitsnyang</a>, einer Morgenwecker-App.',
    'home.hero.cta': 'Kitsnyang ansehen',
    'home.actions.aria': 'Ausgewählte Arbeiten',
    'home.project.body': 'Kostenlos, werbefrei, mit mehreren Wecktönen. Ein Wecker, der Morgen etwas leichter macht.',
    'home.project.linkAria': 'Zur Kitsnyang-Seite wechseln',
    'kitsnyang.meta.description':
      'Kitsnyang ist ein kostenloser, werbefreier Morgenwecker mit mehreren Wecktönen und einer spielerischen Einrichtung.',
    'kitsnyang.meta.title': 'Kitsnyang - ein sanfterer Morgenwecker',
    'kitsnyang.hero.eyebrow': 'Kostenlose Wecker-App / keine Werbung',
    'kitsnyang.hero.line': 'Ein Morgenwecker, der das Aufstehen etwas leichter macht.',
    'kitsnyang.proof.aria': 'Wichtige Kitsnyang-Funktionen',
    'kitsnyang.proof.free': 'Kostenlos',
    'kitsnyang.proof.noAds': 'Keine Werbung',
    'kitsnyang.proof.sounds': 'Viele Töne',
    'kitsnyang.heroStage.aria': 'Vorschau der Kitsnyang-App-Bildschirme',
    'kitsnyang.icon.alt': 'Kitsnyang App-Icon',
    'kitsnyang.phone.list.aria': 'Beispiel für die Weckerliste',
    'kitsnyang.phone.sound.aria': 'Beispiel für die Ton-Auswahl',
    'kitsnyang.alarm.daily': 'Täglich',
    'kitsnyang.alarm.weekdays': 'Werktage',
    'kitsnyang.alarm.weekend': 'Wochenende',
    'kitsnyang.sound.label': 'Weckton',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'Blaue Meeresbrise',
    'kitsnyang.statement.eyebrow': 'Ohne Lärm',
    'kitsnyang.statement.title': 'Nur das, was du brauchst.',
    'kitsnyang.statement.free': 'Kostenlos',
    'kitsnyang.statement.noAds': 'Keine Werbung',
    'kitsnyang.statement.music': 'Mehrere Tracks',
    'kitsnyang.statement.morning': 'Für Morgen gemacht',
    'kitsnyang.showcase.eyebrow': 'Vier Bildschirme',
    'kitsnyang.showcase.title': 'Vier Bildschirme reichen.',
    'kitsnyang.showcase.body': 'Zeit wählen, Farbe wählen, Ton wählen und morgens ausschalten.',
    'kitsnyang.showcase.aria': 'Vier Hauptbildschirme von Kitsnyang',
    'kitsnyang.screen.list.title': 'Weckerliste',
    'kitsnyang.screen.list.body': 'Nur aktive Wecker fallen klar auf.',
    'kitsnyang.screen.time.title': 'Zeit einstellen',
    'kitsnyang.screen.time.body': 'Das Rad bleibt leicht und präzise.',
    'kitsnyang.screen.sound.title': 'Wecktöne',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'Alarm ausschalten',
    'kitsnyang.screen.dismiss.action': 'Aus',
    'kitsnyang.screen.dismiss.body': 'Beim Aufwachen sofort verständlich.',
    'kitsnyang.sounds.eyebrow': 'Wecktöne',
    'kitsnyang.sounds.title': 'Für jede Stimmung ein anderer Morgen.',
    'kitsnyang.sounds.body': 'Höre die ersten Tracks in derselben Reihenfolge wie in der App kurz an.',
    'kitsnyang.sounds.aria': 'Player für ausgewählte Wecktöne',
    'kitsnyang.player.eyebrow': 'Jetzt reinhören',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'Sanft aufwachen',
    'kitsnyang.closing.title': 'Auch Aufwachen<br />darf ein bisschen niedlich sein.',
    'kitsnyang.closing.body': 'Kitsnyang ist kostenlos, werbefrei und lässt dich Töne für den Morgen auswählen.',
  },
  pt: {
    'home.meta.description': 'Um site promocional estático para projetos e serviços da skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Serviços pequenos, interações nítidas.',
    'home.hero.title': 'Pequeno no começo,<br />lapidado para durar.',
    'home.hero.lead':
      'Crio e aperfeiçoo apps, ferramentas e pequenos brinquedos digitais. Agora estou moldando <a href="./kitsnyang.html">Kitsnyang</a>, um app de despertador matinal.',
    'home.hero.cta': 'Ver Kitsnyang',
    'home.actions.aria': 'Trabalhos em destaque',
    'home.project.body': 'Grátis, sem anúncios, com vários sons. Um despertador que deixa a manhã um pouco mais leve.',
    'home.project.linkAria': 'Ir para a página do Kitsnyang',
    'kitsnyang.meta.description':
      'Kitsnyang é um despertador matinal gratuito, sem anúncios, com vários sons e uma configuração divertida.',
    'kitsnyang.meta.title': 'Kitsnyang - um despertador matinal mais leve',
    'kitsnyang.hero.eyebrow': 'App de despertador grátis / sem anúncios',
    'kitsnyang.hero.line': 'Um despertador matinal que torna acordar um pouco mais fácil.',
    'kitsnyang.proof.aria': 'Principais recursos do Kitsnyang',
    'kitsnyang.proof.free': 'Grátis',
    'kitsnyang.proof.noAds': 'Sem anúncios',
    'kitsnyang.proof.sounds': 'Muitos sons',
    'kitsnyang.heroStage.aria': 'Prévia das telas do app Kitsnyang',
    'kitsnyang.icon.alt': 'Ícone do app Kitsnyang',
    'kitsnyang.phone.list.aria': 'Exemplo de tela da lista de alarmes',
    'kitsnyang.phone.sound.aria': 'Exemplo de tela de escolha de som',
    'kitsnyang.alarm.daily': 'Diário',
    'kitsnyang.alarm.weekdays': 'Dias úteis',
    'kitsnyang.alarm.weekend': 'Fim de semana',
    'kitsnyang.sound.label': 'Som do alarme',
    'kitsnyang.sound.featured': 'Brisa de Geoje',
    'kitsnyang.sound.caption': 'Brisa azul do mar',
    'kitsnyang.statement.eyebrow': 'Sem ruído',
    'kitsnyang.statement.title': 'Só o que você precisa.',
    'kitsnyang.statement.free': 'Grátis',
    'kitsnyang.statement.noAds': 'Sem anúncios',
    'kitsnyang.statement.music': 'Várias faixas',
    'kitsnyang.statement.morning': 'Feito para manhãs',
    'kitsnyang.showcase.eyebrow': 'Quatro telas',
    'kitsnyang.showcase.title': 'Quatro telas bastam.',
    'kitsnyang.showcase.body': 'Escolha o horário, a cor, o som e desligue pela manhã.',
    'kitsnyang.showcase.aria': 'Quatro telas principais do Kitsnyang',
    'kitsnyang.screen.list.title': 'Lista de alarmes',
    'kitsnyang.screen.list.body': 'Só os alarmes ativos se destacam.',
    'kitsnyang.screen.time.title': 'Definir horário',
    'kitsnyang.screen.time.body': 'A roda é leve e precisa.',
    'kitsnyang.screen.sound.title': 'Sons de alarme',
    'kitsnyang.sound.geoje': 'Brisa de Geoje',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'Desligar alarme',
    'kitsnyang.screen.dismiss.action': 'Desligar',
    'kitsnyang.screen.dismiss.body': 'Claro à primeira vista quando você acorda.',
    'kitsnyang.sounds.eyebrow': 'Sons',
    'kitsnyang.sounds.title': 'Uma manhã diferente para cada humor.',
    'kitsnyang.sounds.body': 'Ouça as primeiras faixas na mesma ordem do app.',
    'kitsnyang.sounds.aria': 'Player de sons de alarme em destaque',
    'kitsnyang.player.eyebrow': 'Prévia agora',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'Acordar com leveza',
    'kitsnyang.closing.title': 'Até acordar<br />pode ser um pouco fofo.',
    'kitsnyang.closing.body': 'Kitsnyang é grátis, sem anúncios, e deixa você escolher sons feitos para a manhã.',
  },
  id: {
    'home.meta.description': 'Situs promosi statis untuk proyek dan layanan skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Layanan kecil, interaksi jelas.',
    'home.hero.title': 'Dibuat kecil,<br />dipoles agar tahan lama.',
    'home.hero.lead':
      'Saya membuat dan merapikan app, alat, dan mainan digital kecil. Saat ini saya sedang membentuk <a href="./kitsnyang.html">Kitsnyang</a>, app alarm pagi.',
    'home.hero.cta': 'Lihat Kitsnyang',
    'home.actions.aria': 'Karya pilihan',
    'home.project.body': 'Gratis, tanpa iklan, dengan banyak suara alarm. Alarm yang membuat pagi sedikit lebih ringan.',
    'home.project.linkAria': 'Buka halaman Kitsnyang',
    'kitsnyang.meta.description':
      'Kitsnyang adalah app alarm pagi gratis tanpa iklan, dengan banyak suara alarm dan layar pengaturan yang menyenangkan.',
    'kitsnyang.meta.title': 'Kitsnyang - alarm pagi yang lebih ringan',
    'kitsnyang.hero.eyebrow': 'App alarm gratis / tanpa iklan',
    'kitsnyang.hero.line': 'Alarm pagi yang membuat bangun tidur sedikit lebih mudah.',
    'kitsnyang.proof.aria': 'Fitur utama Kitsnyang',
    'kitsnyang.proof.free': 'Gratis',
    'kitsnyang.proof.noAds': 'Tanpa iklan',
    'kitsnyang.proof.sounds': 'Banyak suara',
    'kitsnyang.heroStage.aria': 'Pratinjau layar app Kitsnyang',
    'kitsnyang.icon.alt': 'Ikon app Kitsnyang',
    'kitsnyang.phone.list.aria': 'Contoh layar daftar alarm',
    'kitsnyang.phone.sound.aria': 'Contoh layar pilihan suara alarm',
    'kitsnyang.alarm.daily': 'Setiap hari',
    'kitsnyang.alarm.weekdays': 'Hari kerja',
    'kitsnyang.alarm.weekend': 'Akhir pekan',
    'kitsnyang.sound.label': 'Suara alarm',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'Angin laut biru',
    'kitsnyang.statement.eyebrow': 'Tanpa bising',
    'kitsnyang.statement.title': 'Hanya yang Anda perlukan.',
    'kitsnyang.statement.free': 'Gratis',
    'kitsnyang.statement.noAds': 'Tanpa iklan',
    'kitsnyang.statement.music': 'Beberapa trek',
    'kitsnyang.statement.morning': 'Dibuat untuk pagi',
    'kitsnyang.showcase.eyebrow': 'Empat layar',
    'kitsnyang.showcase.title': 'Empat layar sudah cukup.',
    'kitsnyang.showcase.body': 'Pilih waktu, pilih warna, pilih suara, lalu matikan saat pagi.',
    'kitsnyang.showcase.aria': 'Empat layar utama Kitsnyang',
    'kitsnyang.screen.list.title': 'Daftar alarm',
    'kitsnyang.screen.list.body': 'Hanya alarm aktif yang menonjol.',
    'kitsnyang.screen.time.title': 'Atur waktu',
    'kitsnyang.screen.time.body': 'Roda tetap ringan dan presisi.',
    'kitsnyang.screen.sound.title': 'Suara alarm',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'Matikan alarm',
    'kitsnyang.screen.dismiss.action': 'Matikan',
    'kitsnyang.screen.dismiss.body': 'Jelas terlihat saat Anda bangun.',
    'kitsnyang.sounds.eyebrow': 'Suara alarm',
    'kitsnyang.sounds.title': 'Pagi berbeda untuk setiap suasana.',
    'kitsnyang.sounds.body': 'Dengarkan pratinjau trek pertama dalam urutan yang sama seperti app.',
    'kitsnyang.sounds.aria': 'Pemutar suara alarm pilihan',
    'kitsnyang.player.eyebrow': 'Sedang dipratinjau',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'Bangun dengan lembut',
    'kitsnyang.closing.title': 'Bangun tidur pun<br />bisa terasa sedikit lucu.',
    'kitsnyang.closing.body': 'Kitsnyang gratis, tanpa iklan, dan membantu Anda memilih suara untuk pagi hari.',
  },
  it: {
    'home.meta.description': 'Un sito promozionale statico per i progetti e i servizi di skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Piccoli servizi, interazioni nitide.',
    'home.hero.title': 'Piccolo da creare,<br />curato per durare.',
    'home.hero.lead':
      'Creo e rifinisco app, strumenti e piccoli giocattoli digitali. Ora sto dando forma a <a href="./kitsnyang.html">Kitsnyang</a>, un’app sveglia per il mattino.',
    'home.hero.cta': 'Vedi Kitsnyang',
    'home.actions.aria': 'Lavori in evidenza',
    'home.project.body': 'Gratis, senza pubblicità, con tanti suoni. Una sveglia che rende il mattino un po’ più leggero.',
    'home.project.linkAria': 'Vai alla pagina di Kitsnyang',
    'kitsnyang.meta.description':
      'Kitsnyang è un’app sveglia gratuita e senza pubblicità, con più suoni e una schermata di configurazione giocosa.',
    'kitsnyang.meta.title': 'Kitsnyang - una sveglia mattutina più gentile',
    'kitsnyang.hero.eyebrow': 'App sveglia gratuita / senza pubblicità',
    'kitsnyang.hero.line': 'Una sveglia mattutina che rende il risveglio un po’ più facile.',
    'kitsnyang.proof.aria': 'Funzioni principali di Kitsnyang',
    'kitsnyang.proof.free': 'Gratis',
    'kitsnyang.proof.noAds': 'Senza pubblicità',
    'kitsnyang.proof.sounds': 'Molti suoni',
    'kitsnyang.heroStage.aria': 'Anteprima delle schermate dell’app Kitsnyang',
    'kitsnyang.icon.alt': 'Icona dell’app Kitsnyang',
    'kitsnyang.phone.list.aria': 'Esempio di schermata elenco sveglie',
    'kitsnyang.phone.sound.aria': 'Esempio di schermata scelta suono',
    'kitsnyang.alarm.daily': 'Ogni giorno',
    'kitsnyang.alarm.weekdays': 'Giorni feriali',
    'kitsnyang.alarm.weekend': 'Weekend',
    'kitsnyang.sound.label': 'Suono sveglia',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'Brezza marina blu',
    'kitsnyang.statement.eyebrow': 'Senza rumore',
    'kitsnyang.statement.title': 'Solo quello che serve.',
    'kitsnyang.statement.free': 'Gratis',
    'kitsnyang.statement.noAds': 'Senza pubblicità',
    'kitsnyang.statement.music': 'Più brani',
    'kitsnyang.statement.morning': 'Pensata per il mattino',
    'kitsnyang.showcase.eyebrow': 'Quattro schermate',
    'kitsnyang.showcase.title': 'Quattro schermate bastano.',
    'kitsnyang.showcase.body': 'Scegli l’orario, il colore, il suono e spegni al mattino.',
    'kitsnyang.showcase.aria': 'Quattro schermate principali di Kitsnyang',
    'kitsnyang.screen.list.title': 'Elenco sveglie',
    'kitsnyang.screen.list.body': 'Solo le sveglie attive risaltano.',
    'kitsnyang.screen.time.title': 'Imposta ora',
    'kitsnyang.screen.time.body': 'La rotella resta leggera e precisa.',
    'kitsnyang.screen.sound.title': 'Suoni sveglia',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'Disattiva sveglia',
    'kitsnyang.screen.dismiss.action': 'Disattiva',
    'kitsnyang.screen.dismiss.body': 'Chiara appena ti svegli.',
    'kitsnyang.sounds.eyebrow': 'Suoni',
    'kitsnyang.sounds.title': 'Un mattino diverso per ogni umore.',
    'kitsnyang.sounds.body': 'Ascolta in anteprima i primi brani nello stesso ordine dell’app.',
    'kitsnyang.sounds.aria': 'Player dei suoni sveglia in evidenza',
    'kitsnyang.player.eyebrow': 'Anteprima ora',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'Svegliarsi con dolcezza',
    'kitsnyang.closing.title': 'Anche svegliarsi<br />può essere un po’ carino.',
    'kitsnyang.closing.body': 'Kitsnyang è gratuita, senza pubblicità, e ti fa scegliere suoni pensati per il mattino.',
  },
  th: {
    'home.meta.description': 'เว็บไซต์โปรโมตแบบสแตติกสำหรับโปรเจกต์และบริการของ skyepodium',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'บริการเล็ก ๆ ปฏิสัมพันธ์คมชัด',
    'home.hero.title': 'สร้างให้เล็ก<br />ขัดเกลาให้ใช้นาน',
    'home.hero.lead':
      'ฉันสร้างและปรับแต่งแอป เครื่องมือ และของเล่นดิจิทัลเล็ก ๆ ตอนนี้กำลังดูแล <a href="./kitsnyang.html">Kitsnyang</a> แอปนาฬิกาปลุกยามเช้า',
    'home.hero.cta': 'ดู Kitsnyang',
    'home.actions.aria': 'ผลงานเด่น',
    'home.project.body': 'ฟรี ไม่มีโฆษณา มีเสียงปลุกหลายแบบ นาฬิกาปลุกที่ทำให้เช้าง่ายขึ้นนิดหน่อย',
    'home.project.linkAria': 'ไปยังหน้าของ Kitsnyang',
    'kitsnyang.meta.description':
      'Kitsnyang เป็นแอปนาฬิกาปลุกตอนเช้าฟรี ไม่มีโฆษณา มีเสียงปลุกหลายแบบและหน้าตั้งค่าที่สนุก',
    'kitsnyang.meta.title': 'Kitsnyang - นาฬิกาปลุกตอนเช้าที่อ่อนโยนขึ้น',
    'kitsnyang.hero.eyebrow': 'แอปนาฬิกาปลุกฟรี / ไม่มีโฆษณา',
    'kitsnyang.hero.line': 'นาฬิกาปลุกตอนเช้าที่ทำให้การตื่นง่ายขึ้นนิดหน่อย',
    'kitsnyang.proof.aria': 'คุณสมบัติหลักของ Kitsnyang',
    'kitsnyang.proof.free': 'ฟรี',
    'kitsnyang.proof.noAds': 'ไม่มีโฆษณา',
    'kitsnyang.proof.sounds': 'หลายเสียง',
    'kitsnyang.heroStage.aria': 'ตัวอย่างหน้าจอแอป Kitsnyang',
    'kitsnyang.icon.alt': 'ไอคอนแอป Kitsnyang',
    'kitsnyang.phone.list.aria': 'ตัวอย่างหน้าจอรายการปลุก',
    'kitsnyang.phone.sound.aria': 'ตัวอย่างหน้าจอเลือกเสียงปลุก',
    'kitsnyang.alarm.daily': 'ทุกวัน',
    'kitsnyang.alarm.weekdays': 'วันธรรมดา',
    'kitsnyang.alarm.weekend': 'สุดสัปดาห์',
    'kitsnyang.sound.label': 'เสียงปลุก',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'สายลมทะเลสีฟ้า',
    'kitsnyang.statement.eyebrow': 'ไม่มีเสียงรบกวน',
    'kitsnyang.statement.title': 'เหลือไว้แค่สิ่งที่จำเป็น',
    'kitsnyang.statement.free': 'ฟรี',
    'kitsnyang.statement.noAds': 'ไม่มีโฆษณา',
    'kitsnyang.statement.music': 'หลายแทร็ก',
    'kitsnyang.statement.morning': 'สร้างมาเพื่อยามเช้า',
    'kitsnyang.showcase.eyebrow': 'สี่หน้าจอ',
    'kitsnyang.showcase.title': 'สี่หน้าจอก็เพียงพอ',
    'kitsnyang.showcase.body': 'เลือกเวลา เลือกสี เลือกเสียง แล้วปิดเมื่อถึงตอนเช้า',
    'kitsnyang.showcase.aria': 'สี่หน้าจอหลักของ Kitsnyang',
    'kitsnyang.screen.list.title': 'รายการปลุก',
    'kitsnyang.screen.list.body': 'ให้เฉพาะปลุกที่เปิดอยู่เด่นชัด',
    'kitsnyang.screen.time.title': 'ตั้งเวลา',
    'kitsnyang.screen.time.body': 'วงล้อเบาและแม่นยำ',
    'kitsnyang.screen.sound.title': 'เสียงปลุก',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'ปิดปลุก',
    'kitsnyang.screen.dismiss.action': 'ปิด',
    'kitsnyang.screen.dismiss.body': 'เข้าใจได้ทันทีเมื่อตื่น',
    'kitsnyang.sounds.eyebrow': 'เสียงปลุก',
    'kitsnyang.sounds.title': 'เช้าที่ต่างกันตามอารมณ์',
    'kitsnyang.sounds.body': 'ลองฟังแทร็กแรก ๆ ตามลำดับเดียวกับในแอป',
    'kitsnyang.sounds.aria': 'เครื่องเล่นเสียงปลุกเด่น',
    'kitsnyang.player.eyebrow': 'กำลังพรีวิว',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'ตื่นอย่างนุ่มนวล',
    'kitsnyang.closing.title': 'แม้แต่การตื่น<br />ก็อาจน่ารักขึ้นได้',
    'kitsnyang.closing.body': 'Kitsnyang ฟรี ไม่มีโฆษณา และให้คุณเลือกเสียงที่สร้างมาเพื่อยามเช้า',
  },
  ar: {
    'home.meta.description': 'موقع ترويجي ثابت لمشاريع وخدمات skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'خدمات صغيرة وتفاعلات واضحة.',
    'home.hero.title': 'نبني صغيرا،<br />ونصقل ليبقى طويلا.',
    'home.hero.lead':
      'أصنع وأصقل التطبيقات والأدوات والألعاب الرقمية الصغيرة. أعمل الآن على <a href="./kitsnyang.html">Kitsnyang</a>، تطبيق منبه صباحي.',
    'home.hero.cta': 'عرض Kitsnyang',
    'home.actions.aria': 'أعمال مختارة',
    'home.project.body': 'مجاني، بلا إعلانات، مع عدة أصوات منبه. منبه يجعل الصباح أسهل قليلا.',
    'home.project.linkAria': 'الانتقال إلى صفحة Kitsnyang',
    'kitsnyang.meta.description':
      'Kitsnyang تطبيق منبه صباحي مجاني بلا إعلانات، يقدم عدة أصوات منبه وتجربة إعداد مرحة.',
    'kitsnyang.meta.title': 'Kitsnyang - منبه صباحي ألطف',
    'kitsnyang.hero.eyebrow': 'تطبيق منبه مجاني / بلا إعلانات',
    'kitsnyang.hero.line': 'منبه صباحي يجعل الاستيقاظ أسهل قليلا.',
    'kitsnyang.proof.aria': 'ميزات Kitsnyang الرئيسية',
    'kitsnyang.proof.free': 'مجاني',
    'kitsnyang.proof.noAds': 'بلا إعلانات',
    'kitsnyang.proof.sounds': 'أصوات متعددة',
    'kitsnyang.heroStage.aria': 'معاينة شاشات تطبيق Kitsnyang',
    'kitsnyang.icon.alt': 'أيقونة تطبيق Kitsnyang',
    'kitsnyang.phone.list.aria': 'مثال لشاشة قائمة المنبهات',
    'kitsnyang.phone.sound.aria': 'مثال لشاشة اختيار صوت المنبه',
    'kitsnyang.alarm.daily': 'يوميا',
    'kitsnyang.alarm.weekdays': 'أيام العمل',
    'kitsnyang.alarm.weekend': 'نهاية الأسبوع',
    'kitsnyang.sound.label': 'صوت المنبه',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'نسيم بحر أزرق',
    'kitsnyang.statement.eyebrow': 'بدون ضجيج',
    'kitsnyang.statement.title': 'فقط ما تحتاجه.',
    'kitsnyang.statement.free': 'مجاني',
    'kitsnyang.statement.noAds': 'بلا إعلانات',
    'kitsnyang.statement.music': 'عدة مقاطع',
    'kitsnyang.statement.morning': 'مصمم للصباح',
    'kitsnyang.showcase.eyebrow': 'أربع شاشات',
    'kitsnyang.showcase.title': 'أربع شاشات تكفي.',
    'kitsnyang.showcase.body': 'اختر الوقت واللون والصوت، ثم أوقفه في الصباح.',
    'kitsnyang.showcase.aria': 'أربع شاشات رئيسية من Kitsnyang',
    'kitsnyang.screen.list.title': 'قائمة المنبهات',
    'kitsnyang.screen.list.body': 'المنبهات النشطة تظهر بوضوح فقط.',
    'kitsnyang.screen.time.title': 'ضبط الوقت',
    'kitsnyang.screen.time.body': 'العجلة خفيفة ودقيقة.',
    'kitsnyang.screen.sound.title': 'أصوات المنبه',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'إيقاف المنبه',
    'kitsnyang.screen.dismiss.action': 'إيقاف',
    'kitsnyang.screen.dismiss.body': 'واضح من النظرة الأولى عند الاستيقاظ.',
    'kitsnyang.sounds.eyebrow': 'أصوات المنبه',
    'kitsnyang.sounds.title': 'صباح مختلف لكل مزاج.',
    'kitsnyang.sounds.body': 'استمع إلى المقاطع الأولى بنفس ترتيب التطبيق.',
    'kitsnyang.sounds.aria': 'مشغل أصوات المنبه المختارة',
    'kitsnyang.player.eyebrow': 'معاينة الآن',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'استيقاظ ناعم',
    'kitsnyang.closing.title': 'حتى الاستيقاظ<br />يمكن أن يكون لطيفا قليلا.',
    'kitsnyang.closing.body': 'Kitsnyang مجاني، بلا إعلانات، ويتيح لك اختيار أصوات مصممة للصباح.',
  },
  ru: {
    'home.meta.description': 'Статический промосайт для проектов и сервисов skyepodium.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Небольшие сервисы, четкие взаимодействия.',
    'home.hero.title': 'Делаем небольшим,<br />доводим до долговечности.',
    'home.hero.lead':
      'Я создаю и полирую приложения, инструменты и небольшие цифровые игрушки. Сейчас работаю над <a href="./kitsnyang.html">Kitsnyang</a>, утренним будильником.',
    'home.hero.cta': 'Открыть Kitsnyang',
    'home.actions.aria': 'Избранные работы',
    'home.project.body': 'Бесплатно, без рекламы, с несколькими звуками. Будильник, который делает утро немного легче.',
    'home.project.linkAria': 'Перейти на страницу Kitsnyang',
    'kitsnyang.meta.description':
      'Kitsnyang - бесплатный утренний будильник без рекламы, с несколькими звуками и простой игровой настройкой.',
    'kitsnyang.meta.title': 'Kitsnyang - более мягкий утренний будильник',
    'kitsnyang.hero.eyebrow': 'Бесплатный будильник / без рекламы',
    'kitsnyang.hero.line': 'Утренний будильник, с которым просыпаться немного легче.',
    'kitsnyang.proof.aria': 'Ключевые возможности Kitsnyang',
    'kitsnyang.proof.free': 'Бесплатно',
    'kitsnyang.proof.noAds': 'Без рекламы',
    'kitsnyang.proof.sounds': 'Много звуков',
    'kitsnyang.heroStage.aria': 'Предпросмотр экранов приложения Kitsnyang',
    'kitsnyang.icon.alt': 'Иконка приложения Kitsnyang',
    'kitsnyang.phone.list.aria': 'Пример экрана списка будильников',
    'kitsnyang.phone.sound.aria': 'Пример экрана выбора звука',
    'kitsnyang.alarm.daily': 'Ежедневно',
    'kitsnyang.alarm.weekdays': 'Будни',
    'kitsnyang.alarm.weekend': 'Выходные',
    'kitsnyang.sound.label': 'Звук будильника',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'Синий морской бриз',
    'kitsnyang.statement.eyebrow': 'Без шума',
    'kitsnyang.statement.title': 'Только то, что нужно.',
    'kitsnyang.statement.free': 'Бесплатно',
    'kitsnyang.statement.noAds': 'Без рекламы',
    'kitsnyang.statement.music': 'Несколько треков',
    'kitsnyang.statement.morning': 'Для утра',
    'kitsnyang.showcase.eyebrow': 'Четыре экрана',
    'kitsnyang.showcase.title': 'Четырех экранов достаточно.',
    'kitsnyang.showcase.body': 'Выберите время, цвет, звук и выключите утром.',
    'kitsnyang.showcase.aria': 'Четыре основных экрана Kitsnyang',
    'kitsnyang.screen.list.title': 'Список будильников',
    'kitsnyang.screen.list.body': 'Выделяются только активные будильники.',
    'kitsnyang.screen.time.title': 'Настройка времени',
    'kitsnyang.screen.time.body': 'Колесо легкое и точное.',
    'kitsnyang.screen.sound.title': 'Звуки будильника',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'Отключить будильник',
    'kitsnyang.screen.dismiss.action': 'Отключить',
    'kitsnyang.screen.dismiss.body': 'Понятно сразу после пробуждения.',
    'kitsnyang.sounds.eyebrow': 'Звуки',
    'kitsnyang.sounds.title': 'Разное утро под разное настроение.',
    'kitsnyang.sounds.body': 'Послушайте первые треки в том же порядке, что и в приложении.',
    'kitsnyang.sounds.aria': 'Плеер избранных звуков будильника',
    'kitsnyang.player.eyebrow': 'Сейчас предпросмотр',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'Мягкое пробуждение',
    'kitsnyang.closing.title': 'Даже пробуждение<br />может быть немного милым.',
    'kitsnyang.closing.body': 'Kitsnyang бесплатный, без рекламы, и позволяет выбрать звуки для утра.',
  },
  tr: {
    'home.meta.description': 'skyepodium projeleri ve servisleri için statik tanıtım sitesi.',
    'home.meta.title': 'skyepodium',
    'home.hero.eyebrow': 'Küçük servisler, net etkileşimler.',
    'home.hero.title': 'Küçük kurar,<br />uzun ömürlü olacak şekilde inceltiriz.',
    'home.hero.lead':
      'Uygulamalar, araçlar ve küçük dijital oyuncaklar tasarlayıp parlatıyorum. Şu anda bir sabah alarmı uygulaması olan <a href="./kitsnyang.html">Kitsnyang</a> üzerinde çalışıyorum.',
    'home.hero.cta': 'Kitsnyang’ı gör',
    'home.actions.aria': 'Öne çıkan çalışmalar',
    'home.project.body': 'Ücretsiz, reklamsız, birden fazla alarm sesi. Sabahı biraz daha kolaylaştıran bir alarm.',
    'home.project.linkAria': 'Kitsnyang sayfasına git',
    'kitsnyang.meta.description':
      'Kitsnyang, birden fazla alarm sesi ve eğlenceli alarm ayar ekranı sunan ücretsiz, reklamsız bir sabah alarmı uygulamasıdır.',
    'kitsnyang.meta.title': 'Kitsnyang - daha nazik bir sabah alarmı',
    'kitsnyang.hero.eyebrow': 'Ücretsiz alarm uygulaması / reklamsız',
    'kitsnyang.hero.line': 'Uyanmayı biraz daha kolaylaştıran bir sabah alarmı.',
    'kitsnyang.proof.aria': 'Kitsnyang temel özellikleri',
    'kitsnyang.proof.free': 'Ücretsiz',
    'kitsnyang.proof.noAds': 'Reklamsız',
    'kitsnyang.proof.sounds': 'Birçok ses',
    'kitsnyang.heroStage.aria': 'Kitsnyang uygulama ekranları önizlemesi',
    'kitsnyang.icon.alt': 'Kitsnyang uygulama ikonu',
    'kitsnyang.phone.list.aria': 'Alarm listesi ekranı örneği',
    'kitsnyang.phone.sound.aria': 'Alarm sesi seçim ekranı örneği',
    'kitsnyang.alarm.daily': 'Her gün',
    'kitsnyang.alarm.weekdays': 'Hafta içi',
    'kitsnyang.alarm.weekend': 'Hafta sonu',
    'kitsnyang.sound.label': 'Alarm sesi',
    'kitsnyang.sound.featured': 'Geoje Sea Breeze',
    'kitsnyang.sound.caption': 'Mavi deniz esintisi',
    'kitsnyang.statement.eyebrow': 'Gürültüsüz',
    'kitsnyang.statement.title': 'Sadece gerekenler.',
    'kitsnyang.statement.free': 'Ücretsiz',
    'kitsnyang.statement.noAds': 'Reklamsız',
    'kitsnyang.statement.music': 'Birden çok parça',
    'kitsnyang.statement.morning': 'Sabah için tasarlandı',
    'kitsnyang.showcase.eyebrow': 'Dört ekran',
    'kitsnyang.showcase.title': 'Dört ekran yeter.',
    'kitsnyang.showcase.body': 'Saati seç, rengi seç, sesi seç ve sabah kapat.',
    'kitsnyang.showcase.aria': 'Kitsnyang’ın dört ana ekranı',
    'kitsnyang.screen.list.title': 'Alarm listesi',
    'kitsnyang.screen.list.body': 'Yalnızca açık alarmlar belirginleşir.',
    'kitsnyang.screen.time.title': 'Saat ayarla',
    'kitsnyang.screen.time.body': 'Tekerlek hafif ve hassas kalır.',
    'kitsnyang.screen.sound.title': 'Alarm sesleri',
    'kitsnyang.sound.geoje': 'Geoje Sea Breeze',
    'kitsnyang.sound.orum': 'Orum Breeze, Rise Up',
    'kitsnyang.sound.today': 'Today Lights Up',
    'kitsnyang.screen.dismiss.title': 'Alarmı kapat',
    'kitsnyang.screen.dismiss.action': 'Kapat',
    'kitsnyang.screen.dismiss.body': 'Uyandığında tek bakışta anlaşılır.',
    'kitsnyang.sounds.eyebrow': 'Alarm sesleri',
    'kitsnyang.sounds.title': 'Her ruh hali için farklı bir sabah.',
    'kitsnyang.sounds.body': 'İlk parçaları uygulamadaki sırayla hemen dinleyin.',
    'kitsnyang.sounds.aria': 'Öne çıkan alarm sesi oynatıcısı',
    'kitsnyang.player.eyebrow': 'Şimdi önizleme',
    'kitsnyang.sound.jeju': 'Jeju Tangerine Tok Tok',
    'kitsnyang.sound.stayBlue': 'Into the Neon Sea',
    'kitsnyang.sound.paradise': 'Paraparadise',
    'kitsnyang.sound.ventanas': 'Bright Sea Windows',
    'kitsnyang.closing.eyebrow': 'Yumuşak uyanış',
    'kitsnyang.closing.title': 'Uyanmak bile<br />biraz sevimli olabilir.',
    'kitsnyang.closing.body': 'Kitsnyang ücretsizdir, reklam içermez ve sabaha uygun sesler seçmenizi sağlar.',
  },
};

const HOME_YAMA_TRANSLATIONS = {
  ko: {
    'home.yama.title': '염라의 암행어사',
    'home.yama.body': '마패를 내려쳐 염라를 부르고, 거짓말을 깨는 조선 추리 게임입니다. iPhone과 iPad에서 무료로 할 수 있습니다.',
  },
  en: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'Slam the medallion, summon Yama and break the lie. A mystery game set in old Korea, free on iPhone and iPad.',
  },
  ja: {
    'home.yama.title': '閻魔の暗行御史',
    'home.yama.body': '馬牌を叩きつけて閻魔を呼び、嘘を暴く、朝鮮王朝時代の推理ゲーム。iPhoneとiPadで無料で遊べます。',
  },
  zh: {
    'home.yama.title': '閻羅的暗行御史',
    'home.yama.body': '砸下马牌，召唤阎罗，拆穿谎言。一款以朝鲜王朝为背景的推理游戏，可在 iPhone 和 iPad 上免费游玩。',
  },
  'zh-TW': {
    'home.yama.title': '閻羅的暗行御史',
    'home.yama.body': '把馬牌砸向地面，請閻羅升堂，拆穿謊言。以朝鮮時代為背景的推理遊戲，可在 iPhone 和 iPad 上免費遊玩。',
  },
  vi: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'Đập tấm lệnh bài xuống đất, gọi Diêm Vương và vạch trần lời nói dối. Trò chơi suy luận lấy bối cảnh thời Joseon, dành cho iPhone và iPad.',
  },
  es: {
    'home.yama.title': 'La inspectora secreta de Yama',
    'home.yama.body': 'Golpea el suelo con el medallón, llama a Yama y desmonta la mentira. Un juego de misterio en la antigua Corea, gratis para iPhone y iPad.',
  },
  fr: {
    'home.yama.title': 'L’inspectrice secrète de Yama',
    'home.yama.body': 'Frappez le sol du médaillon, appelez Yama et démontez le mensonge. Un jeu d’enquête dans l’ancienne Corée, gratuit sur iPhone et iPad.',
  },
  de: {
    'home.yama.title': 'Yamas Geheiminspektorin',
    'home.yama.body': 'Medaillon auf den Boden schlagen, Yama rufen, die Lüge aufdecken. Ein Krimispiel im alten Korea, kostenlos für iPhone und iPad.',
  },
  pt: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'Bata o medalhão no chão, invoque Yama e desmonte a mentira. Um jogo de mistério na antiga Coreia, grátis para iPhone e iPad.',
  },
  id: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'Hantamkan medali ke tanah, panggil Yama, dan bongkar kebohongannya. Gim misteri berlatar Korea zaman dulu, gratis untuk iPhone dan iPad.',
  },
  it: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'Sbatti il medaglione a terra, evoca Yama e smonta la bugia. Un gioco investigativo nell’antica Corea, gratis per iPhone e iPad.',
  },
  th: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'ฟาดเหรียญตราลงพื้น เรียกพญายม แล้วเปิดโปงคำโกหก เกมสืบสวนในเกาหลียุคโบราณ เล่นฟรีบน iPhone และ iPad',
  },
  ar: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'اضرب الأرض بالميدالية، واستدعِ ياما، واكشف الكذبة. لعبة تحقيق تدور في كوريا القديمة، مجانية على iPhone وiPad.',
  },
  ru: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'Ударьте медальоном о землю, призовите Яму, владыку мёртвых, и раскройте ложь. Детективная игра о старой Корее, бесплатно для iPhone и iPad.',
  },
  tr: {
    'home.yama.title': 'Yama’s Secret Inspector',
    'home.yama.body': 'Madalyonu yere vur, Yama’yı çağır ve yalanı ortaya çıkar. Eski Kore’de geçen bir gizem oyunu, iPhone ve iPad’de ücretsiz.',
  },
};

for (const [language, translations] of Object.entries(PRIVACY_TRANSLATIONS)) {
  TRANSLATIONS[language] = {
    ...TRANSLATIONS.en,
    ...(TRANSLATIONS[language] || {}),
    ...translations,
  };
}

for (const [language, translations] of Object.entries(EIVIL_PROMOTION_TRANSLATIONS)) {
  TRANSLATIONS[language] = {
    ...TRANSLATIONS.en,
    ...(TRANSLATIONS[language] || {}),
    ...translations,
  };
}

for (const [language, translations] of Object.entries(EIVIL_PRIVACY_TRANSLATIONS)) {
  TRANSLATIONS[language] = {
    ...TRANSLATIONS.en,
    ...(TRANSLATIONS[language] || {}),
    ...translations,
  };
}

for (const [language, translations] of Object.entries(SITE_TRANSLATION_OVERRIDES)) {
  TRANSLATIONS[language] = {
    ...TRANSLATIONS.en,
    ...(TRANSLATIONS[language] || {}),
    ...translations,
  };
}

for (const [language, translations] of Object.entries(HOME_YAMA_TRANSLATIONS)) {
  TRANSLATIONS[language] = {
    ...TRANSLATIONS.en,
    ...(TRANSLATIONS[language] || {}),
    ...translations,
  };
}

const root = document.documentElement;
const pageDefaultLanguage = normalizeLanguage(document.body?.dataset.defaultLanguage) || DEFAULT_LANGUAGE;
const pageSupportedLanguages = (document.body?.dataset.supportedLanguages || SUPPORTED_LANGUAGES.join(','))
  .split(',')
  .map(language => normalizeLanguage(language.trim()))
  .filter(Boolean);
const cat = document.querySelector('[data-cat]');
const heroStage = document.querySelector('[data-hero-stage]');
const soundPlayer = document.querySelector('[data-sound-player]');
const audioPlayer = document.querySelector('[data-audio-player]');
const playerToggle = document.querySelector('[data-player-toggle]');
const playerToggleIcon = document.querySelector('[data-player-toggle-icon]');
const playerTitle = document.querySelector('[data-player-title]');
const playerStatus = document.querySelector('[data-player-status]');
const playerPoem = document.querySelector('[data-player-poem]');
const playerProgress = document.querySelector('[data-player-progress]');
const trackButtons = Array.from(document.querySelectorAll('[data-track-id]'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let ticking = false;
let activeTrackButton = null;
let playerStatusKey = 'kitsnyang.player.ready';

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function normalizeLanguage(value) {
  if (!value) {
    return null;
  }

  const language = value.replace(/_/g, '-').toLowerCase();

  if (language.startsWith('ko')) {
    return 'ko';
  }

  if (language.startsWith('en')) {
    return 'en';
  }

  if (language.startsWith('ja')) {
    return 'ja';
  }

  if (
    language === 'tw' ||
    language === 'zh-tw' ||
    language.startsWith('zh-tw-') ||
    language === 'zh-hant-tw' ||
    language.startsWith('zh-hant-tw-')
  ) {
    return 'zh-TW';
  }

  if (language === 'zh' || language.startsWith('zh-')) {
    return 'zh';
  }

  if (language.startsWith('vi')) {
    return 'vi';
  }

  if (language.startsWith('es')) {
    return 'es';
  }

  if (language.startsWith('fr')) {
    return 'fr';
  }

  if (language.startsWith('de')) {
    return 'de';
  }

  if (language.startsWith('pt')) {
    return 'pt';
  }

  if (language.startsWith('id')) {
    return 'id';
  }

  if (language.startsWith('it')) {
    return 'it';
  }

  if (language.startsWith('th')) {
    return 'th';
  }

  if (language.startsWith('ar')) {
    return 'ar';
  }

  if (language.startsWith('ru')) {
    return 'ru';
  }

  if (language.startsWith('tr')) {
    return 'tr';
  }

  return null;
}

function readStoredLanguage() {
  try {
    return normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch (error) {
    console.warn('Unable to read language preference.', error);
    return null;
  }
}

function writeStoredLanguage(language) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch (error) {
    console.warn('Unable to save language preference.', error);
  }
}

function getPreferredLanguage() {
  const params = new URLSearchParams(window.location.search);
  const queryLanguage = normalizeLanguage(params.get('lang'));

  if (queryLanguage && pageSupportedLanguages.includes(queryLanguage)) {
    return queryLanguage;
  }

  const storedLanguage = readStoredLanguage();

  if (storedLanguage && pageSupportedLanguages.includes(storedLanguage)) {
    return storedLanguage;
  }

  for (const language of window.navigator.languages || [window.navigator.language]) {
    const normalizedLanguage = normalizeLanguage(language);

    if (normalizedLanguage && pageSupportedLanguages.includes(normalizedLanguage)) {
      return normalizedLanguage;
    }
  }

  return pageDefaultLanguage;
}

function getRawTranslation(language, key) {
  const activeTranslations = TRANSLATIONS[language];

  if (activeTranslations && Object.prototype.hasOwnProperty.call(activeTranslations, key)) {
    return activeTranslations[key];
  }

  if (language !== 'en' && Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key)) {
    return TRANSLATIONS.en[key];
  }

  return TRANSLATIONS[pageDefaultLanguage]?.[key] || TRANSLATIONS[DEFAULT_LANGUAGE][key] || '';
}

function formatTranslation(language, value) {
  const appName = getRawTranslation(language, 'common.appName');
  return value.split('키츠냥').join(appName);
}

function getTranslation(language, key) {
  return formatTranslation(language, getRawTranslation(language, key));
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderHighlightedTranslation(language, textKey, highlightKey) {
  const text = getTranslation(language, textKey);
  const highlight = getTranslation(language, highlightKey);
  const escapedText = escapeHtml(text).replace(/\n/g, '<br />');

  if (!highlight) {
    return escapedText;
  }

  const escapedHighlight = escapeHtml(highlight);
  const highlightIndex = escapedText.indexOf(escapedHighlight);

  if (highlightIndex < 0) {
    return escapedText;
  }

  return `${escapedText.slice(0, highlightIndex)}<mark>${escapedHighlight}</mark>${escapedText.slice(
    highlightIndex + escapedHighlight.length,
  )}`;
}

function updateLanguageUrl(language) {
  const url = new URL(window.location.href);

  if (language === pageDefaultLanguage) {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', language);
  }

  window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}

function localizeHref(href, language) {
  const hashIndex = href.indexOf('#');
  const beforeHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';
  const queryIndex = beforeHash.indexOf('?');
  const path = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
  const query = queryIndex >= 0 ? beforeHash.slice(queryIndex + 1) : '';
  const params = new URLSearchParams(query);

  if (language === pageDefaultLanguage) {
    params.delete('lang');
  } else {
    params.set('lang', language);
  }

  const nextQuery = params.toString();
  return `${path}${nextQuery ? `?${nextQuery}` : ''}${hash}`;
}

function shouldPreserveLanguage(anchor) {
  const href = anchor.getAttribute('href');

  if (!href || href.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(href)) {
    return false;
  }

  return href.includes('.html');
}

function updateLocalLinks(language) {
  for (const anchor of document.querySelectorAll('a[href]')) {
    if (!shouldPreserveLanguage(anchor)) {
      continue;
    }

    const baseHref = anchor.dataset.baseHref || anchor.getAttribute('href');
    anchor.dataset.baseHref = baseHref;
    anchor.setAttribute('href', localizeHref(baseHref, language));
  }
}

function updateLanguageButtons(language) {
  for (const button of document.querySelectorAll('[data-language-option]')) {
    const option = button.getAttribute('data-language-option');
    const isActive = option === language;

    button.setAttribute('aria-checked', String(isActive));
    button.classList.toggle('is-active', isActive);
  }
}

function updateLocalizedContent(language) {
  root.lang = TRANSLATIONS[language] ? language : 'en';
  root.dataset.language = language;

  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = getTranslation(language, element.getAttribute('data-i18n'));
  }

  for (const element of document.querySelectorAll('[data-i18n-html]')) {
    element.innerHTML = getTranslation(language, element.getAttribute('data-i18n-html'));
  }

  for (const element of document.querySelectorAll('[data-i18n-content]')) {
    element.setAttribute('content', getTranslation(language, element.getAttribute('data-i18n-content')));
  }

  for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
    element.setAttribute('aria-label', getTranslation(language, element.getAttribute('data-i18n-aria-label')));
  }

  for (const element of document.querySelectorAll('[data-i18n-alt]')) {
    element.setAttribute('alt', getTranslation(language, element.getAttribute('data-i18n-alt')));
  }

  updateLanguageButtons(language);
  updateLocalLinks(language);
  syncSoundPlayerText(language);
}

function setLanguage(language, options = {}) {
  if (!pageSupportedLanguages.includes(language)) {
    return;
  }

  updateLocalizedContent(language);

  if (options.persist) {
    writeStoredLanguage(language);
  }

  if (options.updateUrl) {
    updateLanguageUrl(language);
  }
}

function bindLanguageControls() {
  for (const button of document.querySelectorAll('[data-language-option]')) {
    button.addEventListener('click', () => {
      setLanguage(button.getAttribute('data-language-option'), {
        persist: true,
        updateUrl: true,
      });
    });
  }
}

function getCurrentLanguage() {
  return root.dataset.language || DEFAULT_LANGUAGE;
}

function getTrackTitle(button, language) {
  return getTranslation(language, button.getAttribute('data-track-key'));
}

function getTrackPoemHtml(button, language) {
  return renderHighlightedTranslation(
    language,
    button.getAttribute('data-track-poem-key'),
    button.getAttribute('data-track-highlight-key'),
  );
}

function setPlayerStatus(key) {
  playerStatusKey = key;

  if (playerStatus) {
    playerStatus.textContent = getTranslation(getCurrentLanguage(), playerStatusKey);
  }
}

function syncSoundPlayerText(language) {
  if (!soundPlayer || !activeTrackButton) {
    return;
  }

  if (playerTitle) {
    playerTitle.textContent = getTrackTitle(activeTrackButton, language);
  }

  if (playerStatus) {
    playerStatus.textContent = getTranslation(language, playerStatusKey);
  }

  if (playerPoem) {
    playerPoem.innerHTML = getTrackPoemHtml(activeTrackButton, language);
  }

  syncPlayerToggleLabel();
}

function syncPlayerToggleLabel() {
  if (!playerToggle || !audioPlayer) {
    return;
  }

  const labelKey = audioPlayer.paused
    ? playerToggle.getAttribute('data-player-play-label')
    : playerToggle.getAttribute('data-player-pause-label');

  playerToggle.setAttribute('aria-label', getTranslation(getCurrentLanguage(), labelKey));

  if (playerToggleIcon) {
    playerToggleIcon.textContent = audioPlayer.paused ? '▶' : 'Ⅱ';
  }
}

function updatePlayerProgress() {
  if (!audioPlayer || !playerProgress) {
    return;
  }

  const duration = Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0 ? audioPlayer.duration : 1;
  const progress = clamp(audioPlayer.currentTime / duration, 0, 1);
  playerProgress.style.transform = `scaleX(${progress})`;
}

function selectTrack(button) {
  if (!button || !audioPlayer) {
    return;
  }

  activeTrackButton = button;

  for (const trackButton of trackButtons) {
    const isActive = trackButton === button;
    trackButton.classList.toggle('is-active', isActive);
    trackButton.setAttribute('aria-pressed', String(isActive));
  }

  const src = button.getAttribute('data-audio-src');
  if (src && audioPlayer.dataset.activeSrc !== src) {
    audioPlayer.src = src;
    audioPlayer.dataset.activeSrc = src;
    audioPlayer.load();
    updatePlayerProgress();
  }

  syncSoundPlayerText(getCurrentLanguage());
}

function setPlayerPlaying(isPlaying) {
  soundPlayer?.classList.toggle('is-playing', isPlaying);
  syncPlayerToggleLabel();
}

function playActiveTrack() {
  if (!audioPlayer || !activeTrackButton) {
    return;
  }

  audioPlayer.play().then(() => {
    setPlayerStatus('kitsnyang.player.playing');
  }).catch(error => {
    console.warn('Unable to play preview track.', error);
    setPlayerStatus('kitsnyang.player.error');
    setPlayerPlaying(false);
  });
}

function bindSoundPlayer() {
  if (!soundPlayer || !audioPlayer || trackButtons.length === 0) {
    return;
  }

  selectTrack(trackButtons[0]);
  setPlayerStatus('kitsnyang.player.ready');

  for (const button of trackButtons) {
    button.addEventListener('click', () => {
      selectTrack(button);
      audioPlayer.currentTime = 0;
      playActiveTrack();
    });
  }

  playerToggle?.addEventListener('click', () => {
    if (audioPlayer.paused) {
      playActiveTrack();
      return;
    }

    audioPlayer.pause();
  });

  audioPlayer.addEventListener('play', () => {
    setPlayerPlaying(true);
    setPlayerStatus('kitsnyang.player.playing');
  });

  audioPlayer.addEventListener('pause', () => {
    setPlayerPlaying(false);

    if (!audioPlayer.ended) {
      setPlayerStatus('kitsnyang.player.paused');
    }
  });

  audioPlayer.addEventListener('ended', () => {
    setPlayerPlaying(false);
    setPlayerStatus('kitsnyang.player.ended');
    updatePlayerProgress();
  });

  audioPlayer.addEventListener('timeupdate', updatePlayerProgress);
  audioPlayer.addEventListener('loadedmetadata', updatePlayerProgress);
}

function updateMotion() {
  const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
  const progress = window.scrollY / maxScroll;
  const heroRect = heroStage?.getBoundingClientRect();
  const heroRange = heroRect ? window.innerHeight + heroRect.height : 1;
  const heroProgress = heroRect ? clamp((window.innerHeight - heroRect.top) / heroRange, 0, 1) : 0;
  const y = Math.round(progress * 160);
  const x = Math.round(Math.sin(progress * Math.PI * 2) * 34);
  const heroFastY = Math.round((heroProgress - 0.5) * 86);
  const heroSlowY = Math.round((0.5 - heroProgress) * 42);
  const heroDriftX = Math.round(Math.sin(heroProgress * Math.PI) * 18);

  root.style.setProperty('--motion-y', `${y}px`);
  root.style.setProperty('--motion-x', `${x}px`);
  root.style.setProperty('--hero-fast-y', `${heroFastY}px`);
  root.style.setProperty('--hero-slow-y', `${heroSlowY}px`);
  root.style.setProperty('--hero-drift-x', `${heroDriftX}px`);
  root.style.setProperty('--hero-drift-x-neg', `${heroDriftX * -1}px`);

  if (cat) {
    cat.style.rotate = `${Math.round(Math.sin(progress * Math.PI * 3) * 5)}deg`;
  }

  ticking = false;
}

function requestMotionUpdate() {
  if (reduceMotion || ticking) {
    return;
  }

  ticking = true;
  window.requestAnimationFrame(updateMotion);
}

function updatePointerMotion(event) {
  if (reduceMotion || !heroStage) {
    return;
  }

  const rect = heroStage.getBoundingClientRect();
  const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
  const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
  const x = clamp(offsetX, -0.5, 0.5);
  const y = clamp(offsetY, -0.5, 0.5);

  root.style.setProperty('--pointer-main-x', `${Math.round(x * 24)}px`);
  root.style.setProperty('--pointer-main-y', `${Math.round(y * 18)}px`);
  root.style.setProperty('--pointer-side-x', `${Math.round(x * -16)}px`);
  root.style.setProperty('--pointer-side-y', `${Math.round(y * -12)}px`);
  root.style.setProperty('--pointer-soft-x', `${Math.round(x * 10)}px`);
  root.style.setProperty('--pointer-soft-x-neg', `${Math.round(x * -10)}px`);
  root.style.setProperty('--pointer-soft-y', `${Math.round(y * 8)}px`);
}

function resetPointerMotion() {
  root.style.setProperty('--pointer-main-x', '0px');
  root.style.setProperty('--pointer-main-y', '0px');
  root.style.setProperty('--pointer-side-x', '0px');
  root.style.setProperty('--pointer-side-y', '0px');
  root.style.setProperty('--pointer-soft-x', '0px');
  root.style.setProperty('--pointer-soft-x-neg', '0px');
  root.style.setProperty('--pointer-soft-y', '0px');
}

function observeRevealElements() {
  const revealElements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    for (const element of revealElements) {
      element.classList.add('is-visible');
    }

    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      }
    },
    {threshold: 0.25},
  );

  for (const element of revealElements) {
    observer.observe(element);
  }
}

bindLanguageControls();
bindSoundPlayer();
setLanguage(getPreferredLanguage(), {persist: false, updateUrl: false});
observeRevealElements();

window.addEventListener('scroll', requestMotionUpdate, {passive: true});
window.addEventListener('resize', requestMotionUpdate);
heroStage?.addEventListener('pointermove', updatePointerMotion);
heroStage?.addEventListener('pointerleave', resetPointerMotion);
updateMotion();
