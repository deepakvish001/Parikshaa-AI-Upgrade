Zero padding wali average pooling karo jisme padding average mein **nahi gini** jaati, aur uska backward pass.

`x` `(C, H, W)` hai. Window `kh` × `kw` hai, `sh` neeche aur `sw` right chalti hai, upar neeche `ph` rows aur left right `pw` columns pad karne ke baad. Result `(C, Ho, Wo)` hai jahan

$$Ho = ⌊(H + 2ph - kh) / sh⌋ + 1, \qquad Wo = ⌊(W + 2pw - kw) / sw⌋ + 1$$

Har sum ko window ke **asli** cells ki ginti se divide karo, `kh · kw` se nahi. Har window mein kam se kam ek asli cell hai.

Aage ki layers result ke shape ka `g` wapas bhejti hain: $g = \partial L / \partial out$.

**`share_blame(x, g, k, s, p)` likho.** `k`, `s`, `p` pairs `(kh, kw)`, `(sh, sw)`, `(ph, pw)` hain. `out` (averages) aur `dx` $= \partial L / \partial x$, `x` ke shape ka, bina border, return karo. Kisi window mein na hone wale cell ko 0 milta hai. Inputs ko mat badalna.
