/* Trang thiệp cưới mẫu "Hương Cảng" — cuộn dọc, sắc đỏ son / vàng kim / neon trên nền tối.
   Mở bằng cánh cửa sơn mài tách đôi chữ 囍; đếm ngược bằng quân bài; hộp quà là bao lì xì.
   Cũng như thiep.html: giá trị cố định trong CONFIG, tự chạy khi import, chỉ phụ thuộc esc. */
import { esc } from '../../../utils/format.js';

const IMG = 'assets/img/thiep/';
const CONFIG = {
  couple: {
    bride: 'Minh Trang', groom: 'Quốc Hưng',
    brideNote: 'Út nữ', groomNote: 'Trưởng nam',
  },
  families: {
    groom: { side: 'Nhà trai', father: 'Ông Trần Quốc Thái', mother: 'Bà Lê Thị Hoa', address: 'Tân Bình, TP. Hồ Chí Minh' },
    bride: { side: 'Nhà gái', father: 'Ông Nguyễn Văn Bình', mother: 'Bà Phạm Thị Lan', address: 'Hải Châu, Đà Nẵng' },
  },
  weddingISO: '2026-12-06T11:00:00+07:00',
  solarText: 'Chủ nhật, ngày 06 tháng 12 năm 2026',
  lunarText: 'Nhằm ngày 28 tháng Mười, năm Bính Ngọ',
  timeText: '11 giờ 00',
  message: 'Trân trọng báo tin lễ thành hôn của con chúng tôi và kính mời quý khách đến chung vui, nâng ly chúc phúc cho đôi trẻ trong ngày trọng đại.',
  guest: { salutation: 'Kính gửi', name: 'Cô Minh Anh' },
  venue: {
    name: 'Trung tâm Hội nghị & Tiệc cưới Hoàng Gia',
    address: '194 Hoàng Văn Thụ, Phường 9, Tân Bình, TP. Hồ Chí Minh',
    mapQuery: '194 Hoàng Văn Thụ, Phường 9, Tân Bình, Hồ Chí Minh',
  },
  schedule: [
    { time: '10:30', title: 'Đón khách', note: 'Chụp ảnh lưu niệm cùng cô dâu chú rể' },
    { time: '11:00', title: 'Lễ thành hôn', note: 'Nghi lễ trao nhẫn, rót rượu' },
    { time: '11:30', title: 'Khai tiệc', note: 'Nâng ly chúc mừng' },
    { time: '13:30', title: 'Tiễn khách', note: 'Cảm ơn quý khách đã đến chung vui' },
  ],
  dressCode: {
    text: 'Gợi ý trang phục theo tông đỏ, vàng hoặc đen — áo dài, sườn xám hay vest đều rất hợp.',
    colors: ['#A3111B', '#D4A23F', '#14070A', '#F3E6CC'],
  },
  stories: [
    { title: 'Lần đầu gặp gỡ', date: '2019', text: 'Hai người bạn chung lớp, cùng ăn trưa, cùng thức khuya ôn thi.' },
    { title: 'Thành người thương', date: '2021', text: 'Một ngày nhận ra, người ấy đã chiếm trọn thanh xuân.' },
    { title: 'Lời hẹn ước', date: '2025', text: 'Một câu hỏi rất khẽ giữa hoàng hôn — và một cái gật đầu thật nhanh.' },
  ],
  album: ['gallery-1', 'gallery-2', 'gallery-3', 'gallery-4', 'gallery-5', 'gallery-6'].map(k => `${IMG}${k}.svg`),
  images: { hero: `${IMG}gallery-1.svg`, bride: `${IMG}bride.svg`, groom: `${IMG}groom.svg` },
  gifts: [
    { side: 'Mừng cưới nhà trai', bank: 'Vietcombank', account: '0123 456 789', holder: 'TRAN QUOC HUNG', qr: '' },
    { side: 'Mừng cưới nhà gái', bank: 'Techcombank', account: '1903 4567 8910', holder: 'NGUYEN MINH TRANG', qr: '' },
  ],
  wishes: [
    { name: 'Thu Hà', text: 'Chúc hai bạn trăm năm hạnh phúc, sớm có tin vui nhé!' },
    { name: 'Anh Khoa', text: 'Bạch đầu giai lão, vĩnh kết đồng tâm!' },
  ],
  music: 'assets/music/henuoctuhuvo.mp3',
};

/* ---------- Hoạ tiết ---------- */
const XI = '囍';
const iconMusic = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 18.5a2.5 2.5 0 1 1-1.5-2.29V5.6l11-2.2v11.6a2.5 2.5 0 1 1-1.5-2.29V6.1L9 7.6z"/></svg>`;
const iconPin = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-5.1-7-11a7 7 0 0 1 14 0c0 5.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>`;
/* Dây pháo: số quả cố định, so le trái/phải để trông như treo thật. */
const firecrackers = side => `<div class="hc-fc hc-fc--${side}" aria-hidden="true">${Array.from({ length: 11 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}<b></b></div>`;
/* Khung chia đôi chữ 囍: hai nửa trượt ra hai bên khi khung có class .in. */
const splitXi = cls => `<div class="${cls}__half ${cls}__half--l"><span class="hc-xi">${XI}</span></div><div class="${cls}__half ${cls}__half--r"><span class="hc-xi">${XI}</span></div>`;

/* ---------- Lịch tháng cưới, tuần bắt đầu thứ Hai ---------- */
function calendar(iso) {
  const d = new Date(iso);
  const y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(lead).fill(''), ...Array.from({ length: days }, (_, i) => i + 1)];
  return `<div class="hc-cal rv">
    <p class="hc-cal__title">Tháng ${m + 1} · ${y}</p>
    <div class="hc-cal__grid">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(w => `<b>${w}</b>`).join('')}
      ${cells.map(c => `<span${c === day ? ' class="is-day"' : ''}>${c}</span>`).join('')}</div></div>`;
}

function render(c) {
  const { couple, families, venue, guest } = c;
  const names = `${esc(couple.groom)} <em>&amp;</em> ${esc(couple.bride)}`;
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&z=16&output=embed`;
  const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.mapQuery)}`;
  const amaps = `https://maps.apple.com/?daddr=${encodeURIComponent(venue.mapQuery)}`;
  const family = f => `<div class="hc-fam"><p class="hc-fam__side">${esc(f.side)}</p>
    <p>${esc(f.father)}</p><p>${esc(f.mother)}</p><p class="hc-fam__addr">${esc(f.address)}</p></div>`;
  const person = (img, name, role) => `<figure class="hc-person rv">
    <div class="hc-person__frame"><img src="${img}" alt="${esc(role)} ${esc(name)}" loading="lazy"></div>
    <figcaption><span>${esc(role)}</span>${esc(name)}</figcaption></figure>`;
  const tile = (key, label) => `<div class="hc-tile"><span class="hc-tile__num" data-cd="${key}">–</span><span class="hc-tile__lbl">${label}</span></div>`;
  const qr = g => g.qr ? `<img src="${esc(g.qr)}" alt="Mã QR chuyển khoản ${esc(g.side)}">`
    : `<div class="hc-qr__ph" aria-label="Chưa có mã QR">QR</div>`;

  return `
  <div class="hc-door" id="hc-door" role="button" tabindex="0" aria-label="Mở thiệp">
    <div class="hc-door__stage">
      ${splitXi('hc-door')}
    </div>
    <p class="hc-door__hint">Chạm để mở cửa${c.music ? ' · có nhạc' : ''}</p>
  </div>

  <button class="hc-music" id="hc-music" type="button" aria-label="Bật hoặc tắt nhạc nền" aria-pressed="false">${iconMusic}</button>

  <main class="hc-page">
    <section class="hc-sec hc-hero">
      ${firecrackers('l')}${firecrackers('r')}
      <p class="hc-neon hc-neon--sm rv">Hỷ Sự</p>
      <div class="hc-reveal rv" id="hc-reveal">
        <img src="${c.images.hero}" alt="Ảnh cưới ${esc(couple.groom)} và ${esc(couple.bride)}" fetchpriority="high">
        ${splitXi('hc-reveal')}
      </div>
      <h1 class="hc-names rv">${names}</h1>
      <p class="hc-hero__date rv">${esc(c.solarText)}</p>
    </section>

    <section class="hc-sec hc-invite">
      <p class="hc-greet rv">${esc(guest.salutation)}<strong>${esc(guest.name)}</strong></p>
      <div class="hc-fams rv">${family(families.groom)}<span class="hc-xi hc-xi--mini">${XI}</span>${family(families.bride)}</div>
      <p class="hc-text rv">${esc(c.message)}</p>
      <div class="hc-couple">
        ${person(c.images.groom, couple.groom, `Chú rể · ${couple.groomNote}`)}
        ${person(c.images.bride, couple.bride, `Cô dâu · ${couple.brideNote}`)}
      </div>
    </section>

    <section class="hc-sec hc-when">
      <h2 class="hc-neon rv">Ngày chung đôi</h2>
      <div class="hc-when__card rv">
        <p class="hc-when__time">${esc(c.timeText)}</p>
        <p class="hc-when__solar">${esc(c.solarText)}</p>
        <p class="hc-when__lunar">${esc(c.lunarText)}</p>
      </div>
      ${calendar(c.weddingISO)}
      <div class="hc-tiles rv" id="hc-countdown">${tile('d', 'Ngày')}${tile('h', 'Giờ')}${tile('m', 'Phút')}${tile('s', 'Giây')}</div>
    </section>

    <section class="hc-sec hc-story">
      <h2 class="hc-neon rv">Chuyện tình</h2>
      <ol class="hc-timeline">${c.stories.map(s => `<li class="rv"><span class="hc-timeline__date">${esc(s.date)}</span>
        <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>
      <div class="hc-album">${c.album.map((src, i) => `<button class="hc-album__item rv" type="button" data-photo="${i}" aria-label="Xem ảnh ${i + 1}">
        <img src="${src}" alt="" loading="lazy"></button>`).join('')}</div>
    </section>

    <section class="hc-sec hc-where">
      <h2 class="hc-neon rv">Địa điểm</h2>
      <div class="hc-map rv">
        <iframe src="${mapEmbed}" title="Bản đồ đến ${esc(venue.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
      <p class="hc-where__name rv">${esc(venue.name)}</p>
      <p class="hc-where__addr rv">${iconPin} ${esc(venue.address)}</p>
      <div class="hc-btns rv">
        <a class="hc-btn" href="${gmaps}" target="_blank" rel="noopener">Google Maps</a>
        <a class="hc-btn hc-btn--ghost" href="${amaps}" target="_blank" rel="noopener">Apple Maps</a>
      </div>
    </section>

    <section class="hc-sec hc-plan">
      <h2 class="hc-neon rv">Lịch trình</h2>
      <ul class="hc-sched">${c.schedule.map(s => `<li class="rv"><b>${esc(s.time)}</b><div><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p></div></li>`).join('')}</ul>
      <div class="hc-dress rv">
        <h3>Trang phục</h3>
        <div class="hc-dress__sw">${c.dressCode.colors.map(col => `<span style="background:${esc(col)}"></span>`).join('')}</div>
        <p>${esc(c.dressCode.text)}</p>
      </div>
    </section>

    <section class="hc-sec hc-rsvp" id="hc-rsvp">
      <h2 class="hc-neon rv">Xác nhận tham dự</h2>
      <form class="hc-form rv" novalidate>
        <label>Họ tên<input name="name" required maxlength="80" value="${esc(guest.name)}"></label>
        <label>Bạn là khách của
          <select name="side"><option value="groom">Nhà trai</option><option value="bride">Nhà gái</option></select></label>
        <label>Phản hồi
          <select name="answer"><option value="yes">Sẽ đến chung vui</option><option value="no">Rất tiếc, không thể đến</option></select></label>
        <label>Số người đi cùng (kể cả bạn)<input name="size" type="number" min="1" max="20" value="1"></label>
        <button class="hc-btn" type="submit">Gửi xác nhận</button>
      </form>
      <p class="hc-done" role="status" hidden></p>
      <div class="hc-count rv" id="hc-count"></div>
    </section>

    <section class="hc-sec hc-wishes">
      <h2 class="hc-neon rv">Sổ lưu bút</h2>
      <form class="hc-form hc-form--wish rv" novalidate>
        <input name="name" required maxlength="60" placeholder="Tên của bạn">
        <textarea name="text" required maxlength="300" placeholder="Lời chúc gửi đôi trẻ…"></textarea>
        <button class="hc-btn" type="submit">Gửi lời chúc</button>
      </form>
      <ul class="hc-wishlist" id="hc-wishlist"></ul>
    </section>

    <section class="hc-sec hc-gift">
      <h2 class="hc-neon rv">Hộp mừng cưới</h2>
      <p class="hc-text rv">Chạm vào bao lì xì để xem thông tin chuyển khoản.</p>
      <div class="hc-envs">${c.gifts.map((g, i) => `<div class="hc-env rv" data-env="${i}">
        <button class="hc-env__face" type="button" aria-expanded="false"><span class="hc-xi">${XI}</span><small>${esc(g.side)}</small></button>
        <div class="hc-env__info">
          <div class="hc-qr">${qr(g)}</div>
          <p><b>${esc(g.bank)}</b></p><p class="hc-env__acc">${esc(g.account)}</p><p>${esc(g.holder)}</p>
          <button class="hc-btn hc-btn--sm" type="button" data-copy="${esc(g.account.replace(/\s/g, ''))}">Sao chép số tài khoản</button>
        </div></div>`).join('')}</div>
    </section>

    <section class="hc-sec hc-end">
      ${firecrackers('l')}${firecrackers('r')}
      <p class="hc-neon hc-neon--lg rv">Cảm ơn</p>
      <p class="hc-names hc-names--sm rv">${names}</p>
      <p class="hc-text rv">Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi.</p>
    </section>
  </main>

  <dialog class="hc-lightbox" id="hc-lightbox" aria-label="Xem ảnh">
    <img alt="">
    <button type="button" class="hc-lightbox__close" data-lb="close" aria-label="Đóng">×</button>
    <button type="button" class="hc-lightbox__nav hc-lightbox__nav--p" data-lb="-1" aria-label="Ảnh trước">‹</button>
    <button type="button" class="hc-lightbox__nav hc-lightbox__nav--n" data-lb="1" aria-label="Ảnh sau">›</button>
    <p class="hc-lightbox__count"></p>
  </dialog>`;
}

function init() {
  const c = CONFIG;
  document.body.classList.add('hc-body');
  document.body.innerHTML = render(c);
  const $ = id => document.getElementById(id);

  /* Nhạc nền: chỉ bật sau cú chạm mở cửa (trình duyệt chặn autoplay). */
  const audio = c.music ? new Audio(c.music) : null;
  if (audio) audio.loop = true;
  const musicBtn = $('hc-music');
  const syncMusic = () => { const on = audio && !audio.paused; musicBtn.classList.toggle('is-on', on); musicBtn.setAttribute('aria-pressed', String(on)); };
  musicBtn.addEventListener('click', () => { if (!audio) return; audio.paused ? audio.play().catch(() => {}) : audio.pause(); });
  audio?.addEventListener('play', syncMusic); audio?.addEventListener('pause', syncMusic);
  if (!audio) musicBtn.hidden = true;

  /* Hiện dần khi cuộn tới; chỉ chạy sau khi cửa mở để hiệu ứng đầu trang không bị lỡ. */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15 });

  const door = $('hc-door');
  const openDoor = () => {
    if (door.classList.contains('is-open')) return;
    door.classList.add('is-open');
    audio?.play().catch(() => {});
    document.body.classList.add('is-opened');
    setTimeout(() => document.querySelectorAll('.rv').forEach(el => io.observe(el)), 900);
    setTimeout(() => door.remove(), 2200);
  };
  door.addEventListener('click', openDoor);
  door.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoor(); } });

  /* Đếm ngược trên quân bài. */
  const target = new Date(c.weddingISO).getTime();
  const cd = $('hc-countdown');
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) { cd.innerHTML = '<p class="hc-text">Đã đến ngày vui!</p>'; clearInterval(timer); return; }
    cd.querySelector('[data-cd="d"]').textContent = Math.floor(diff / 864e5);
    cd.querySelector('[data-cd="h"]').textContent = pad(Math.floor(diff / 36e5) % 24);
    cd.querySelector('[data-cd="m"]').textContent = pad(Math.floor(diff / 6e4) % 60);
    cd.querySelector('[data-cd="s"]').textContent = pad(Math.floor(diff / 1e3) % 60);
  };
  const timer = setInterval(tick, 1000); tick();

  /* Album: lightbox trình chiếu, có nút và phím ← →. */
  const lb = $('hc-lightbox'), lbImg = lb.querySelector('img'), lbCount = lb.querySelector('.hc-lightbox__count');
  let photo = 0;
  const show = i => { photo = (i + c.album.length) % c.album.length; lbImg.src = c.album[photo]; lbCount.textContent = `${photo + 1} / ${c.album.length}`; };
  document.querySelector('.hc-album').addEventListener('click', e => {
    const b = e.target.closest('[data-photo]'); if (b) { show(Number(b.dataset.photo)); lb.showModal(); }
  });
  lb.addEventListener('click', e => {
    const a = e.target.closest('[data-lb]')?.dataset.lb;
    if (a === 'close' || e.target === lb) lb.close(); else if (a) show(photo + Number(a));
  });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(photo + 1); if (e.key === 'ArrowLeft') show(photo - 1); });

  /* RSVP: mẫu tĩnh, chỉ cộng dồn số khách theo từng bên trên máy. */
  const counts = { groom: 0, bride: 0 };
  const countEl = $('hc-count');
  const drawCount = () => { countEl.innerHTML = `<span>Nhà trai <b>${counts.groom}</b> khách</span><span>Nhà gái <b>${counts.bride}</b> khách</span>`; };
  drawCount();
  const rsvpForm = document.querySelector('.hc-rsvp form'), done = document.querySelector('.hc-done');
  rsvpForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(rsvpForm);
    const name = String(f.get('name')).trim();
    if (!name) { rsvpForm.elements.name.focus(); return; }
    const yes = f.get('answer') === 'yes';
    if (yes) counts[f.get('side')] += Math.max(1, Number(f.get('size')) || 1);
    drawCount();
    done.hidden = false;
    done.textContent = yes ? `Cảm ơn ${name}! Hẹn gặp bạn trong ngày vui.` : `Cảm ơn ${name} đã báo tin. Mong sớm gặp lại bạn!`;
  });

  /* Sổ lưu bút. */
  const wishes = [...c.wishes];
  const list = $('hc-wishlist');
  const drawWishes = () => { list.innerHTML = wishes.map(w => `<li><b>${esc(w.name)}</b><p>${esc(w.text)}</p></li>`).join(''); };
  drawWishes();
  const wishForm = document.querySelector('.hc-form--wish');
  wishForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = wishForm.elements.name.value.trim(), text = wishForm.elements.text.value.trim();
    if (!name || !text) { (name ? wishForm.elements.text : wishForm.elements.name).focus(); return; }
    wishes.unshift({ name, text }); drawWishes(); wishForm.reset();
  });

  /* Bao lì xì: chạm để mở / gập; sao chép số tài khoản. */
  document.querySelector('.hc-envs').addEventListener('click', async e => {
    const copy = e.target.closest('[data-copy]');
    if (copy) {
      try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = 'Đã sao chép'; }
      catch { copy.textContent = copy.dataset.copy; }
      return;
    }
    const face = e.target.closest('.hc-env__face');
    if (!face) return;
    const env = face.closest('.hc-env');
    const open = env.classList.toggle('is-open');
    face.setAttribute('aria-expanded', String(open));
  });
}

init();
