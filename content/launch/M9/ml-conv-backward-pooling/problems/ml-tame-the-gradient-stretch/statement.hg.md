Ek loom saree ka ek pattern har taraf dohrata hai, isliye pattern ka koi border nahi hai: aakhri row ke baad phir pehli row aati hai, aur columns mein bhi yahi hota hai. Pattern `x` ka shape `(C, n, m)` hai: channels, rows, columns. Network ki ek layer ke stencils `w` ka shape `(O, C, kh, kw)` hai aur wo `(O, n, m)` shape ka `y` deti hai:

$$y[o, i, j] = \sum_{c} \sum_{e=0}^{kh-1} \sum_{f=0}^{kw-1} w[o, c, e, f] \cdot x[c,\ (i + e)\ \text{mod}\ n,\ (j + f)\ \text{mod}\ m]$$

`x` aur `y` ko lambe vectors ki tarah likho. Tab $y = A x$, jahan matrix `A` mein `O · n · m` rows aur `C · n · m` columns hain, aur `y` ka gradient `g` wapas `x` tak $A^\top g$ bankar jaata hai. Uska **stretch** $\|A^\top g\| / \|g\|$ hai, jahan $\|\cdot\|$ squares ke sum ka root hai. Bahut si layers stretch karen to gradients phat jaate hain. Isliye layer ko teen steps mein shaant kiya jaata hai.

1. **Naapo.** `before` un saare `g` par sabse bada stretch hai jo 0 nahi hain.
2. **Clip karo.** Singular value decomposition $A = P S Q^\top$ lo aur `S` ki har singular value jo `bound` se upar hai, use `bound` kar do. Naya matrix phir se upar wale wrap-round rule ki layer hai, par uske stencils `z` pattern jitne bade ho sakte hain, shape `(O, C, n, m)`.
3. **Kaato.** Har stencil ki sirf pehli `kh` rows aur `kw` columns rakho: `cut[o, c, e, f] = z[o, c, e, f]` jab `e < kh`, `f < kw`. Baaki 0 ho jaata hai.

Kaatne se stretch phir `bound` se upar ja sakta hai, isliye ek baar aur naapo: `after` usi pattern size par stencils `cut` wali layer ka sabse bada stretch hai.

**`calm_layer(w, n, m, bound)` likho.** `before`, `w` ke shape ka `cut`, aur `after` return karo. Inputs ko mat badalna. Poore matrix `A` mein billions tak entries hongi, isliye use banaya nahi ja sakta.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
