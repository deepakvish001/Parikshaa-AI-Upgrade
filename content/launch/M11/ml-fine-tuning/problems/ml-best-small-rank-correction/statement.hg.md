Ek help desk linear layer ki matrix `W0` ko frozen rakhti hai aur sirf ek chhota sudhaar $\Delta$ jod sakti hai jiski rank zyada se zyada $r$ ho, kyunki aisa sudhaar store karna sasta hai. Ghanton train karne se pehle team jaanna chahti hai ki is size ka **koi bhi** sudhaar unke data par kitna achha ho sakta hai.

- `X` ki shape `(n, p)` hai: har row mein ek input.
- `Y` ki shape `(n, q)` hai: har input ka chaaha hua output.
- `W0` ki shape `(p, q)` hai, aur sudhaar $\Delta$ ki bhi. Layer $X (W0 + \Delta)$ deti hai.

Rank $r$ ke liye sabse kam loss hai

$$E(r) = \min_{\text{rank}(\Delta) \le r} \ \frac{1}{n q} \, \| X (W0 + \Delta) - Y \|^2$$

Yahan $\|M\|^2$ yaani $M$ ke saare numbers ke squares ka sum. Minimum `(p, q)` shape ki un saari real matrices $\Delta$ par hai jinki rank zyada se zyada $r$ hai.

**`least_losses(X, Y, W0, ranks)` likho.** `ranks` whole numbers ki list hai; har ek ke liye $E(r)$ usi order mein return karo. Rank 0 mein sirf zero sudhaar allowed hai. `p` ya `q` se badi rank sudhaar par koi rok nahi lagati.

`X` ke columns independent hona zaroori nahi, aur inputs columns se kam bhi ho sakte hain. Tab sabse achha sudhaar ek hi nahi hota, par sabse kam loss ek hi hota hai. Inputs ko mat badalna.
