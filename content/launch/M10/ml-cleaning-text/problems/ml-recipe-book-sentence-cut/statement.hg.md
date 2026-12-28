Ek recipe book ek lambi line mein type ki gayi hai. Mushkil recipes dhoondhne ke liye hum jaanna chahte hain ki har sentence mein kitne words hain. Dikkat dot ki hai: `Rs. 90.50` mein wo do baar aata hai aur kuch khatam nahi karta.

**End marks** hain `.`, `?`, `!` aur danda (code point `U+0964`). Saath saath khade end marks ka har sabse lamba run lo:

1. Do ya zyada marks ka run hamesha sentence khatam karta hai.
2. Akela `?`, `!` ya danda hamesha sentence khatam karta hai.
3. Akela `.` jiske theek pehle digit ho **aur** theek baad bhi digit ho, kuch khatam nahi karta.
4. Baaki har akele `.` ke liye uske theek pehle letters ka sabse lamba tukda lo. Agar wo poora tukda, small letters mein, `short_forms` mein hai, to dot kuch khatam nahi karta. Warna wo sentence khatam karta hai.

Aakhri end ke baad jo bache, wo bhi ek sentence hai.

**Sentence ke words:** `,` `;` `:` `(` `)` ko space maano aur spaces par todo. Jis tukde mein kam se kam ek letter ya digit ho, wo word hai. Isliye `90.50` aur `Rs.` ek ek word hain, aur akela `-` word nahi hai. Bina word wala sentence chhod diya jaata hai.

**`sentence_lengths(text, short_forms)` likho.** `text` ek string hai aur `short_forms` small letters ke words ki list. Har sentence ke words ki ginti, order mein, list ya 1-D integer array mein return karo. Koi sentence na ho to wo khaali hai.
