Ek medical college saalon tak blood sugar ki study karta hai. Ek pathology lab use har mahine ki lists deti hai, par naam nahi. Doctors ko phir bhi dikhna chahiye ki do tests **ek hi insaan** ke hain, isliye har insaan ko ek code milta hai. Lab ke desk ek hi insaan ko kai tarah se likhte hain.

**`study_rows(rows, study, seal)` likho.** Ek row mein `card`, `phone`, `name`, `month`, `test`, `value` ho sakte hain, aur doosre fields bhi, jaise `remark`, jismein clerk ne kuch bhi likha ho sakta hai.

**Ye kaun hai?** Pehle teeno fields saaf karo; jo field gaayab ya `None` hai wo khaali ginta hai.

- `card`: sirf English letters aur digits, letters capital. `lp-204 17` ban jaata hai `LP20417`.
- `phone`: sirf 0 se 9 ke digits, aur unmein se aakhri 10. 10 se kam digits hon to khaali.
- `name`: chhote letters, dono sire par blank nahi, shabdon ke beech ek blank.

Card wali row us card ki hai. Jis row mein card nahi par phone aur naam dono hain, uska ek **pair** hai: `phone|name`. Ek phone aksar poori family ka hota hai, isliye sirf phone kaafi nahi.

- Agar **card wali** rows mein ye pair dikhta hai, aur un sab mein ek hi card hai, to row us card ki hai.
- Agar pair do ya zyada alag cards ke saath dikhta hai, ya kisi ke saath nahi, to row khud pair ki hai.

Jis row mein na card hai na pair, wo kisi ki nahi jise hum pehchaan sakein.

**Bahar kya jaata hai?** Har row ke liye ek nayi row, usi kram mein, jismein theek `who`, `month`, `test` aur `value` hon. Aur koi field bahar nahi jaana chahiye. `who` hai

- `seal(study + "|card|" + card)`, ya
- `seal(study + "|pair|" + phone + "|" + name)`, ya
- `None`, jab koi pehchaan nahi.

`seal` diya gaya hai: wo lab ke secret word se ek text ko code mein badalta hai, ek hi text ke liye hamesha wahi code. Study ka naam andar hai, isliye do studies apni lists jod nahi sakti.
