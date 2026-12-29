Ek lambi line mein har sentence ke words gino, `Rs. 90.50` jaise dots par bina toote.

**End marks** `.`, `?`, `!` aur danda (`U+0964`) hain. Saath saath end marks ke har sabse lambe run ke liye:

1. Do ya zyada marks hamesha sentence khatam karte hain.
2. Akela `?`, `!` ya danda hamesha khatam karta hai.
3. Akela `.` jiske theek pehle **aur** baad digit ho, kuch khatam nahi karta.
4. Kisi aur akele `.` ke liye uske theek pehle ke letters ka sabse lamba stretch lo. Wo chhote letters mein `short_forms` mein ho to dot kuch khatam nahi karta; warna sentence khatam.

Aakhri end ke baad bacha hua bhi sentence hai.

**Words:** `,` `;` `:` `(` `)` ko space maano aur spaces par kaato. Tukda word hai agar usme letter ya digit ho. To `90.50` aur `Rs.` ek ek word, akela `-` koi nahi. Bina words wala sentence chhod diya jaata hai.

**`sentence_lengths(text, short_forms)` likho.** `short_forms` chhote letters ke words ki list hai. Har sentence ke words ki ginti order mein, list ya 1-D integer array mein return karo (koi na ho to khaali).
