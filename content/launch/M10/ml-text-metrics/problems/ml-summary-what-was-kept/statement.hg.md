Gaon ka ek radio har lambi khabar se ek chhoti line banata hai. Har khabar ke liye hamare paas ek insaan ki likhi chhoti line (**reference**) aur ek tool ki likhi line (**summary**) hai. Tool ne reference ka kitna bachaya?

Hum texts ki har jodi ko do tarah se dekhte hain.

- **Runs.** Run yaani `n` words jo ek doosre ke bagal mein hain. Maan lo $a$ reference ke runs ki ginti hai aur $b$ summary ke runs ki, repeats ke saath. Jo run ek text mein $x$ baar aur doosre mein $y$ baar hai, wo $\min(x, y)$ common runs deta hai; alag alag runs par inka jod $c$ hai.
- **Kram.** Ab $a$ aur $b$ words ki gintiyan hain, aur $c$ words ki us sabse lambi list ki lambai hai jo **dono** texts mein baayein se daayein padhi ja sake, beech ke words chhode ja sakte hain.

Har tareeka teen numbers deta hai, recall $R$, precision $P$ aur dono ka mila score $F$. Yahan $\beta$ diya hua hai aur batata hai ki recall kitna zyada maayne rakhta hai:

$$R = \frac{c}{a}, \quad P = \frac{c}{b}, \quad F = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

Agar $c = 0$ ho to teeno 0 hain, tab bhi jab $a$ ya $b$ 0 ho.

**`summary_scores(refs, summaries, n, beta)` likho.** Dono `s` texts ki lists hain, aur ek text words ki list hai; summary khaali ho sakti hai. Har jodi ke chhah numbers alag nikalo, phir **har number ka jodiyon par mean** return karo, is kram mein: runs ke $R, P, F$, phir kram ke $R, P, F$. Yaani return hone wala $F$, $F$ values ka mean hai.
