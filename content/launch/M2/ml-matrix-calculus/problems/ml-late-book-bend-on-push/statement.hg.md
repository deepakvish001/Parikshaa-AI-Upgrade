Ek library andaza lagati hai ki kaunsi kitaabein der se lautengi. Record $i$ mein `d` numbers $x_i$ hain aur ek label $y_i$, jo der ke liye `1` hai aur time par ke liye `-1`. Wahi record $c_i$ baar dekha gaya ($c_i$ 0 bhi ho sakta hai). Weights $w$ ke saath loss hai

$$F(w) = \frac{\sum_i c_i \log\left(1 + e^{-y_i \, x_i \cdot w}\right)}{\sum_i c_i} + \frac{\lambda}{2} \|w\|^2$$

Log natural wala hai. $g(w)$ $F$ ka slope hai: `d` numbers, har weight ke liye ek. Training ka ek samajhdaar step ye bhi jaanna chahta hai ki slope khud kaise badalta hai. Agar weights disha $v$ mein hilna shuru karein, to slope itna badalna shuru karta hai

$$h(v) = \lim_{\epsilon \to 0} \frac{g(w + \epsilon v) - g(w)}{\epsilon}$$

aur ye bhi `d` numbers hain.

**`loss_slope_bend(X, y, c, w, V, lam)` likho.** Shapes hain `X` `(n, d)`, `y` aur `c` `(n,)`, `w` `(d,)` aur `V` `(k, d)`, jiski har row mein ek disha hai; `lam` hi $\lambda$ hai. Teen cheezein return karo:

- number $F(w)$;
- slope $g(w)$, shape `(d,)`;
- `(k, d)` shape ka array jiski row $r$, `V` ki row $r$ ke liye $h(v)$ hai.

Exact formulas lagao, chhota $\epsilon$ nahi. Products $x_i \cdot w$ hazaaron mein ho sakte hain, 0 ke dono taraf. Ek test mein `d` 12000 hai, doosre mein `n` 12000: us size ki ek square table ko hi 1.15 GB chahiye, tumhari memory se zyada. Inputs ko mat badalna.
