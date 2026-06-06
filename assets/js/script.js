// =====================================
// Yogi & Anggun Wedding Invitation
// =====================================

// Paksa browser tidak menyimpan posisi scroll
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// Hapus hash (#rsvp, #gallery, dll) saat halaman dibuka
if (window.location.hash) {
  history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search
  );
}

// Saat halaman selesai dimuat, selalu ke atas
window.addEventListener("load", () => {
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 100);
});

// Lock scroll selama cover masih tampil
document.body.classList.add("lock");

// =====================================
// Nama Tamu dari URL
// contoh:
// ?to=Anggun%20Dwi%20Wijayanti
// =====================================

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");

if (guest) {
  const guestNameElement = document.getElementById("guestName");

  if (guestNameElement) {
    guestNameElement.textContent = decodeURIComponent(guest).replace(
      /\+/g,
      " "
    );
  }
}

// =====================================
// Tombol Buka Undangan
// =====================================

const openInvitationButton = document.getElementById("openInvitation");
const openingSection = document.getElementById("opening");

if (openInvitationButton && openingSection) {
  openInvitationButton.addEventListener("click", () => {
    // Hapus hash jika ada
    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );

    // Paksa kembali ke atas
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

    // Aktifkan scroll
    document.body.classList.remove("lock");

    // Animasi cover hilang
    openingSection.classList.add("hide");

    // Hapus cover setelah animasi selesai
    setTimeout(() => {
      openingSection.remove();

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
      });
    }, 900);
  });
}

// =====================================
// Countdown
// =====================================

const targetDate = new Date(
  "2029-05-14T08:00:00+07:00"
).getTime();

function updateCountdown() {
  const distance = targetDate - Date.now();

  const safeDistance = Math.max(distance, 0);

  const days = Math.floor(
    safeDistance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (safeDistance % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (safeDistance % (1000 * 60 * 60)) /
      (1000 * 60)
  );

  const seconds = Math.floor(
    (safeDistance % (1000 * 60)) / 1000
  );

  const dayElement = document.getElementById("days");
  const hourElement = document.getElementById("hours");
  const minuteElement = document.getElementById("minutes");
  const secondElement = document.getElementById("seconds");

  if (dayElement) dayElement.textContent = days;
  if (hourElement) hourElement.textContent = hours;
  if (minuteElement) minuteElement.textContent = minutes;
  if (secondElement) secondElement.textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =====================================
// Gallery Slider
// =====================================

const images = [
  "assets/images/foto1.jpg",
  "assets/images/foto2.jpg",
  "assets/images/foto3.jpg"
];

let current = 0;

const slideImage =
  document.getElementById("slideImage");

const thumbs =
  document.querySelectorAll(".thumb");

function setSlide(index) {
  if (!slideImage) return;

  current =
    (index + images.length) %
    images.length;

  slideImage.style.opacity = "0";

  setTimeout(() => {
    slideImage.src = images[current];
    slideImage.style.opacity = "1";
  }, 150);

  thumbs.forEach((thumb) =>
    thumb.classList.remove("active")
  );

  if (thumbs[current]) {
    thumbs[current].classList.add("active");
  }
}

const prevBtn =
  document.getElementById("prevBtn");

const nextBtn =
  document.getElementById("nextBtn");

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    setSlide(current - 1);
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    setSlide(current + 1);
  });
}

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    setSlide(Number(thumb.dataset.index));
  });
});

// Auto Slide
setInterval(() => {
  setSlide(current + 1);
}, 4500);

// =====================================
// Copy Nomor Rekening / Gopay
// =====================================

function copyText(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      alert("Nomor berhasil disalin");
    })
    .catch(() => {
      alert(text);
    });
}

// =====================================
// Reveal Animation
// =====================================

const observer =
  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.16
    }
  );

document
  .querySelectorAll(".reveal")
  .forEach((element) => {
    observer.observe(element);
  });