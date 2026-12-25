Ek printer sajaaye hue masthead bechta hai. Masthead `n` letters ka word `s` hai. Lambai `L` ki **opening** uske pehle `L` letters hain. 1 se `n` tak har lambai ka ek price `v[L]` hai. Price negative bhi ho sakta hai, jab printer paise lautata hai.

Customer kuch lambaiyan `L1 < L2 < ... < Lk` chunta hai aur har ek ka frame paata hai. Niyam:

- Aakhri lambai `n` hai: poora masthead hamesha frame hota hai.
- Har chhoti opening agli wali ke **shuru me bhi aur ant me bhi** aati hai.
- Dono copies overlap nahi honi chahiye: `2 · Li ≤ L(i+1)`.

**Chuni hui lambaiyon ka sabse bada total price batao.**

Function `bestPrice(s, v)` likho (Python aur C me: `best_price`) jo wo total lautaye.
