Vijayawada ki ek kirana chain apne customers ko card deti hai. Use ek model chahiye jo bataye ki kaun aana band karega ($y = 1$) aur kaun aata rahega ($y = 0$). Table teen offices ne mil kar banayi hai, isliye training se pehle har column ki jaanch hogi. Khaali khaana `nan` hai.

**Numbers do groups ko kitna alag karte hain.** Kuch rows ke liye ek ek number ki koi bhi list lo. Unmein se $y = 1$ wali ek random row aur $y = 0$ wali ek random row chuno. $P$ is baat ka chance hai ki pehli ka number bada ho, jahan barabar numbers aadha gine jaate hain. **Strength** hai

$$\max(P,\ 1 - P)$$

aur agar do groups mein se ek khaali ho to ye `0.5` hai.

`train` ke har column ke liye nikalo

- **value strength**: un rows se jahan column khaali nahi hai;
- **gap strength**: saari rows se, number 1 jahan khaana khaali hai aur 0 jahan nahi hai;
- **code**, jo sabse pehle fit ho: `1` agar value strength kam se kam `bar` hai; `2` agar gap strength kam se kam `bar` hai; `3` agar column ID jaisa dikhta hai: koi khaali khaana nahi, sirf poore numbers, sab alag; warna `0`.

Jo strength `bar` se zyada se zyada $10^{-9}$ kam ho, use bar tak pahuncha hua maano.

Aakhir mein **shared rows** gino: wo test rows jo har column mein kisi train row ke barabar hain, jahan khaali khaana khaali khaane ke barabar hai. Do barabar test rows do gini jaati hain.

**`leak_report(train, y, test, bar)` likho.** `train` ka shape `(n, d)` hai, `y` ki lambai `n`, `test` ka shape `(u, d)`. Chaar cheezein return karo: `d` value strengths, `d` gap strengths, `d` codes aur shared rows ki ginti. 20000 train rows ho sakti hain, isliye har jode ko ek ek karke milana bahut dheema hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
