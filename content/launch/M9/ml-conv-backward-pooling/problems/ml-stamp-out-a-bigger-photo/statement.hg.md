Ek block printing workshop ke paas ek layer `A` hai jo kapde ki badi photo se chhota sketch banati hai. Photo `v` ka shape `(B, HB, WB)` hai: channels, rows, columns. Stencils `w` ka shape `(C, B, kh, kw)` hai. Photo ke upar aur neeche zeros ki `ph` rows, aur baayein aur daayein zeros ki `pw` columns lagti hain. Phir har stencil us par chalta hai, ek baar mein `sh` rows neeche aur `sw` columns daayein, bina ghumaye. Photo ke bahar zeros ko $v = 0$ likhen to:

$$(A v)[c, i, j] = \sum_{b} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[c, b, e, f] \cdot v[b,\ i \cdot sh - ph + e,\ j \cdot sw - pw + f]$$

Sketch mein $\lfloor (HB + 2ph - kh)/sh \rfloor + 1$ rows aur $\lfloor (WB + 2pw - kw)/sw \rfloor + 1$ columns hote hain.

Ab workshop ko ulti taraf jaane wali layer chahiye, `(C, H, W)` shape ke sketch `x` se `(B, HB, WB)` shape ki photo `y` tak, **unhi** stencils ke saath. `y` ek rule se tay hota hai: us shape ki **har** photo `v` ke liye,

$$\sum_{c,i,j} x[c,i,j] \cdot (A v)[c,i,j] = \sum_{b,r,q} y[b,r,q] \cdot v[b,r,q]$$

Aisa `y` theek ek hi hota hai.

**`way_back(x, w, s, p, size)` likho.** `s`, `p` aur `size` ye pairs hain: `(sh, sw)`, `(ph, pw)` aur `(HB, WB)`. `y` return karo. Agar layer `A` `HB` by `WB` ki photo ko theek `H` by `W` ka sketch nahi banati, to `None` return karo. Jo stencil zeros wali photo mein sama hi nahi sakta, wo koi sketch nahi deta, isliye wahan bhi `None`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
