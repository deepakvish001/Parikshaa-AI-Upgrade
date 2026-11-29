**Udaharan 1: bijli ka bill.** Bill `units × rate + fixedCharge` hai, units 10^6 tak aur rate 10^4 tak. Sawaal 1 batata hai ki guna 10^10 tak ja sakta hai, isliye teeno 64-bit dabbon me padhe jaate hain. `45000 12 150` ke liye: 45000 × 12 + 150 = 540150.

**Udaharan 2: safar ka samay.** Bus `distance` km `speed` km per ghante par chalti hai. Samay ghante aur minute me chhapo, bache seconds kaat kar. Yahan do auzaar milte hain: **bhaag se pehle guna** (`distance * 60 / speed`, taaki minute na khoyen), phir **`/` aur `%` se todna**. `150 40` ke liye: 150 × 60 = 9000, 9000 / 40 = 225 minute, jo 3 ghante 45 minute hain. Slider isi udaharan ko follow karta hai. (`distance / speed * 60` 3 × 60 = 180 deta, 45 minute kho kar.)

**Udaharan 3: dashamlav wala average.** Teen marks, 70, 85 aur 92, ka jod 247 hai. `3.0` se bhaag dene par double division hota hai: 82.333…, `82.33` chhapta hai.

| Udaharan | Input | Process auzaar | Output |
|---|---|---|---|
| 1 | `45000 12 150` | 64-bit | `540150` |
| 2 | `150 40` | pehle guna, `/` aur `%` | `3 45` |
| 3 | `70 85 92` | double me cast | `82.33` |
