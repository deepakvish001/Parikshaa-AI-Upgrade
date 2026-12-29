Har rank `r` ke liye batao ki rank zyada se zyada $r$ wale fix se sabse kam loss kitna ho sakta hai, bina training ke. Linear layer ki matrix `W0` frozen rehti hai; sirf chhota fix $\Delta$ joda jaata hai.

- `X` ki shape `(n, p)` hai: har row me ek input.
- `Y` ki shape `(n, q)` hai: har input ka chahiye wala output.
- `W0` ki shape `(p, q)` hai, aur fix $\Delta$ ki bhi. Layer $X (W0 + \Delta)$ deti hai.

$$E(r) = \min_{\text{rank}(\Delta) \le r} \ \frac{1}{n q} \, \| X (W0 + \Delta) - Y \|^2$$

Yahan $\|M\|^2$, $M$ ke saare numbers ke squares ka sum hai. Minimum `(p, q)` shape ki un saari real matrices $\Delta$ par hai jinki rank zyada se zyada $r$ hai.

**`least_losses(X, Y, W0, ranks)` likho.** `ranks` whole numbers ki list hai; har ek ke liye $E(r)$ usi order me return karo. Rank 0 me sirf zero fix allowed hai. `p` ya `q` se badi rank fix par koi rok nahi lagati.

`X` ke columns independent hona zaroori nahi, aur inputs columns se kam ho sakte hain. Tab best fix unique nahi hota, par sabse kam loss unique hai. Inputs ko mat badalna.
