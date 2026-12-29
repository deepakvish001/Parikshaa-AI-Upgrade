Naapo ki wrap-around convolution gradients ko kitna kheenchti hai, use clip karo, kernel size tak kaato aur phir naapo.

Pattern `x` `(C, n, m)` rows aur columns mein wrap hota hai. Stencils `w` `(O, C, kh, kw)` se layer `y` `(O, n, m)` deti hai:

$$y[o, i, j] = \sum_{c} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[o, c, e, f] \cdot x[c,\ (i + e)\ \text{mod}\ n,\ (j + f)\ \text{mod}\ m]$$

Lambe vectors mein $y = A x$, jahan `A` mein `O · n · m` rows aur `C · n · m` columns hain; gradient `g` wapas $A^\top g$ ban kar jaata hai. Uska **stretch** $\|A^\top g\| / \|g\|$ hai ($\|\cdot\|$ squares ke sum ka root).

1. **Naapo.** `before` saare non-zero `g` par sabse bada stretch hai.
2. **Clip.** $A = P S Q^\top$ (SVD) lekar `bound` se upar har singular value ko `bound` karo. Result phir wrap-round layer hai, lekin uske stencils `z` `(O, C, n, m)` ho sakte hain.
3. **Kaato.** `cut[o, c, e, f] = z[o, c, e, f]` jab `e < kh`, `f < kw`; baaki 0.

Kaatne se stretch phir `bound` se upar ja sakta hai: `after` usi size par stencils `cut` ka sabse bada stretch hai.

**`calm_layer(w, n, m, bound)` likho.** `before`, `cut` (`w` ke shape ka) aur `after` return karo. Inputs ko mat badalna. `A` mein billions entries ho sakti hain, to use banaya nahi ja sakta.
