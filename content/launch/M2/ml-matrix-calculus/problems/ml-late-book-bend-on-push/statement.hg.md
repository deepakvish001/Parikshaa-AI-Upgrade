Weighted logistic loss, uska gradient, aur `V` ki har disha ke liye Hessian-vector product lautao.

Record $i$ me `d` numbers $x_i$, label $y_i$ (`1` ya `-1`) aur ginti $c_i$ (0 ho sakti hai) hai. Weights $w$ ke saath:

$$F(w) = \frac{\sum_i c_i \log\left(1 + e^{-y_i \, x_i \cdot w}\right)}{\sum_i c_i} + \frac{\lambda}{2} \|w\|^2$$

Natural log. $g(w)$ $F$ ka gradient hai. Disha $v$ ke liye:

$$h(v) = \lim_{\epsilon \to 0} \frac{g(w + \epsilon v) - g(w)}{\epsilon}$$

**`loss_slope_bend(X, y, c, w, V, lam)` likho.** `X` `(n, d)`, `y` aur `c` `(n,)`, `w` `(d,)`, `V` `(k, d)` har row ek disha; `lam` $\lambda$ hai.

**Teen cheezein return karo:**

- number $F(w)$;
- gradient $g(w)$, shape `(d,)`;
- shape `(k, d)` ka array jiski row $r$ `V` ki row $r$ ka $h(v)$ hai.

Exact formulas use karo, chhota $\epsilon$ nahi. $x_i \cdot w$ hazaaron me ho sakta hai, 0 ke dono taraf. Ek test me `d` 12000 hai, doosre me `n` 12000: utne size ki square table ko 1.15 GB chahiye, memory se zyada. Inputs ko mat badalna.
