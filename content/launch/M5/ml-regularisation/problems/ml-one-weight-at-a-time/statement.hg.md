Ek baar mein ek weight ko uski best value par rakhkar Lasso cost kam karo.

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

$w$ mein $d$ weights hain, $X$ ke har column ka ek, $y$ mein $n$ targets, $\lambda$ `lam` hai, aur $\|v\|^2$ squares ka jod. $X$ ke columns kisi bhi tarah overlap kar sakte hain.

Ek **sweep** weights par $1, 2, \dots, d$ kram mein chalta hai. Har weight us value par rakha jaata hai jo $C(w)$ ko sabse chhota kare, jab baaki sab **abhi** jaise hain waise rahein, is sweep ke badlaav samet. Column saara zero ho to uska weight 0.

**`tune_weights(X, y, lam, start, sweeps)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `start` ka `(d,)` jisme shuru ke weights. Theek `sweeps` sweeps karo, pehle mat ruko. **Aakhri weights**, shape `(d,)`, **aur `(sweeps,)` shape ka array** jisme har sweep ke baad $C(w)$, **return karo**. Inputs mat badalna.

200,000 single updates ho sakte hain, har ek 1,000 rows par, isliye update sasta hona chahiye: arrays use karo, rows par Python loop nahi.
