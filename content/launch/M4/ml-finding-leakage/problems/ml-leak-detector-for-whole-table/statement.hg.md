Model banane se pehle customer table ke har column mein leakage check karo. Model batayega kaun aana band karega ($y = 1$) aur kaun rahega ($y = 0$). Khaali cell `nan` hai.

**Strength**: kuch rows ke liye, har row ka ek number lo. Unme se ek random $y = 1$ wali row aur ek random $y = 0$ wali row chuno. $P$ wo chance hai ki pehli ka number bada ho, barabar numbers aadha gine jaate hain. Strength hai

$$\max(P,\ 1 - P)$$

aur dono groups mein se koi khaali ho to `0.5`.

`train` ke har column ke liye nikaalo:

- **value strength**: un rows se jahan column khaali nahi;
- **gap strength**: saari rows se, khaali cell par number 1 aur bhare par 0;
- **code**, jo pehle fit ho: `1` agar value strength kam se kam `bar` ho; `2` agar gap strength kam se kam `bar` ho; `3` agar column ID jaisa lage: koi khaali cell nahi, sirf poore numbers, sab alag; warna `0`.

Jo strength `bar` se $10^{-9}$ se zyada kam na ho, wo `bar` tak pahunchi maani jaati hai.

Aakhir mein **shared rows** gino: wo test rows jo har column mein kisi train row ke barabar hon; khaali cell khaali cell ke barabar hai. Do barabar test rows do gini jaati hain.

**`leak_report(train, y, test, bar)` likho.** `train` ka shape `(n, d)`, `y` ki lambai `n`, `test` ka shape `(u, d)`. **Chaar cheezein return karo:** `d` value strengths, `d` gap strengths, `d` codes aur shared rows ki ginti. 20000 train rows ho sakti hain, isliye rows ke har jode ko compare karna bahut time lega. Inputs mat badalna.
