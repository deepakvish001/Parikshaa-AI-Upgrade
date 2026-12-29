**Weight normalisation** wali dense layer banao, jisme har weight row ki length aur direction alag rakhi jaati hain.

Layer ke `K` outputs hain. Unit $i$ ek number $g_i$ (length) aur ek row $v_i$ (sirf uski direction matter karti hai) rakhta hai:

$$w_i = g_i \cdot \frac{v_i}{\|v_i\|} \qquad \|v_i\| = \sqrt{\sum_{j} v_{ij}^2} \qquad Y = X W^\top$$

`X` `(N, D)` hai, rows $w_i$ wala $W$ `(K, D)`, `Y` `(N, K)`. Bias nahi hai.

Network `dY` $= \partial L / \partial Y$, `(N, K)`, wapas deta hai. Tab

$$\frac{\partial L}{\partial W} = dY^\top X$$

Is matrix ki row $i$ ko $r_i$ kaho, to length ka slope $r_i$ ka $v_i$ wali taraf wala hissa hai:

$$\frac{\partial L}{\partial g_i} = \frac{r_i \cdot v_i}{\|v_i\|}$$

$v_i$ ka slope wo hai jo $r_i$ mein $v_i$ wala hissa hatane ke baad **bachta** hai, guna $g_i / \|v_i\|$. To wo $v_i$ ke right angle par hota hai.

**`two_knobs(X, v, g, dY)` likho.** `v` `(K, D)`, `g` `(K,)`. `Y`, `g` ke slopes `(K,)` aur `v` ke slopes `(K, D)` return karo. `v` ki koi row poori zero nahi; $g_i$ zero ya negative ho sakta hai, aur wahi formulas lagte hain. Inputs ko mat badalna.
