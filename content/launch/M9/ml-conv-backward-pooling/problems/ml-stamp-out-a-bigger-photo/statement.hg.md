Us convolution `A` wale stencils se transposed convolution likho jo sketch se photo tak wapas jaaye.

`A` photo `v` `(B, HB, WB)` ko stencils `w` `(C, B, kh, kw)` se leta hai, `ph` rows aur `pw` columns zeros padding (bahar $v = 0$), stride `sh`, `sw`, palta nahi:

$$(A v)[c, i, j] = \sum_{b} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[c, b, e, f] \cdot v[b,\ i \cdot sh - ph + e,\ j \cdot sw - pw + f]$$

Sketch mein $⌊(HB + 2ph - kh)/sh⌋ + 1$ rows aur $⌊(WB + 2pw - kw)/sw⌋ + 1$ columns hain.

Sketch `x` `(C, H, W)` se wo `y` `(B, HB, WB)` nikaalo jiske liye **har** photo `v` par:

$$\sum_{c,i,j} x[c,i,j] \cdot (A v)[c,i,j] = \sum_{b,r,q} y[b,r,q] \cdot v[b,r,q]$$

Aisa theek ek `y` hai.

**`way_back(x, w, s, p, size)` likho.** `s`, `p`, `size` pairs `(sh, sw)`, `(ph, pw)`, `(HB, WB)` hain. `y` return karo. Agar `A`, `HB` by `WB` photo ko theek `H` by `W` sketch nahi banata (jab stencil padded photo mein fit hi na ho tab bhi), to `None` return karo. Inputs ko mat badalna.
