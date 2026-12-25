Ek water supply office ko pipes ke baare me `q` messages milte hain, ek ke baad ek. Message `i` ek joda hai `p[i]`, `s[i]`.

- Agar `p[i] > 0` hai, to pipe `p[i]` me `s[i]` severity ka leak report hua hai. Ye us pipe ki purani report ki **jagah** leta hai, chahe nayi severity kam ho.
- Agar `p[i] = 0` hai (tab `s[i] = 0`), to plumber nikalta hai. Wo abhi ki sabse badi severity wala leak karta pipe theek karta hai. Barabari me chhota pipe number leta hai. Wo pipe tab tak leak nahi karta jab tak nayi report na aaye.

**Har plumber message ke liye wo pipe batao jise wo theek karta hai, ya `0` agar koi pipe leak nahi kar raha.**

Function `fixOrder(p, s)` likho (Python aur C me: `fix_order`) jo ye numbers kram se lautaye.
