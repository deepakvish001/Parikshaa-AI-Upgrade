Lab ki har row mein insaan ki jagah ek code rakho, ek hi insaan ke liye hamesha wahi code.

Ek pathology lab blood sugar ki study ke liye ek medical college ko har mahine lists deti hai, bina naam ke. Uske desk ek hi insaan ko kai tarah se likhte hain.

**`study_rows(rows, study, seal)` likho.** Row mein `card`, `phone`, `name`, `month`, `test`, `value` ho sakte hain, aur doosre bhi, jaise `remark`, jismein clerk ne kuch bhi likha ho sakta hai.

**Pehle teen fields saaf karo.** Gaayab ya `None` khaali ginta hai.

- `card`: sirf English letters aur digits, letters capital. `lp-204 17` ban jaata hai `LP20417`.
- `phone`: sirf 0 se 9 ke digits, unmein se aakhri 10. 10 se kam hon to khaali.
- `name`: chhote letters, dono sire par blank nahi, shabdon ke beech ek blank.

**Phir `who` nikaalo.**

- **Row mein card hai:** `seal(study + "|card|" + card)`.
- **Card nahi, par phone aur naam hain:** ye ek **pair** hai, `phone|name`. (Family aksar ek phone rakhti hai, isliye sirf phone kaafi nahi.) Agar **card wali** rows mein ye pair dikhe, sab mein ek hi card ke saath, to upar ki tarah wahi card lo. Agar do ya zyada alag cards dikhein, ya aisi row hi na ho, to `who` hai `seal(study + "|pair|" + phone + "|" + name)`.
- **Warna:** `None`.

`seal` diya gaya hai: wo lab ke secret word se code banata hai, ek hi text ke liye hamesha wahi. Study ka naam andar hai, isliye do studies apni lists jod nahi sakti.

**Har row ke liye ek nayi row return karo, usi kram mein, jismein theek `who`, `month`, `test` aur `value` hon.** Aur koi field bahar nahi jaana chahiye.
