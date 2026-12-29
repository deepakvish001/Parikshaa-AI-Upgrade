**Har plumber message ke liye wo pipe batao jise wo theek karta hai, ya `0` agar koi pipe leak nahi kar raha.**

`q` messages hain. Message `i` ek joda `p[i]`, `s[i]` hai.

- `p[i] > 0` ho to pipe `p[i]` me `s[i]` severity ka leak report hua. Ye us pipe ki purani report ki **jagah** leta hai, chahe nayi severity kam ho.
- `p[i] = 0` ho (tab `s[i] = 0`) to plumber abhi ki sabse badi severity wala leak karta pipe theek karta hai. Barabari me chhota pipe number.
- Theek hua pipe nayi report aane tak leak nahi karta.

`fixOrder(p, s)` likho (Python aur C me: `fix_order`) jo ye numbers order se lautaye.
