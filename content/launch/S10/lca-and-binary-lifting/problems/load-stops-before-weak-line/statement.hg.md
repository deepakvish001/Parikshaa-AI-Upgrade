Ek sheher ke grid me `n` poles ek tree bana kar jude hain. Pole `1` substation par hai. Baaki har pole `i` se pole `parent[i]` tak ek line hai, jo zyada se zyada `rating[i]` units utha sakti hai.

Board `w` units ka load pole `u` se pole `v` ki taraf bhejta hai, unke beech ke ekmatr route se. Load ek ke baad ek line paar karta hai. Wo **us pehli line se pehle ruk jaata hai jiski rating** `w` **se kam ho**. Jis line ki rating `w` ke barabar hai wo load utha leti hai.

**Har request ke liye wo pole batao jahan load rukta hai.** Agar wo saari lines paar kar le, to wo `v` hai. Requests ek doosre se alag hain.

Function `stopPole(n, parent, rating, requests)` likho (Python aur C me: `stop_pole`) jo har request ke liye ek pole lautaye.
