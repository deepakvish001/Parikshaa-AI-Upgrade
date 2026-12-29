Bina bias wali linear SVM ko chhote batches par projected subgradient steps se train karo, step size ghatata hua.

Row $x$ ka label $y$ hai (`1` time par, `-1` late). Saari $n$ rows par cost hai

$$J(w) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - y_i\,(w \cdot x_i))$$

$\lambda$ (`lam`) penalty hai aur $\|w\|$ $w$ ki length. Shuru mein saare weights 0. Step $t = 1, 2, \ldots, T$ $k$ rows ka batch leta hai aur isi kram mein karta hai:

1. Abhi ke weights se batch ki wo rows dhoondho jo **bahut paas** hain: margin $y_i\,(w \cdot x_i)$ $1 - 10^{-9}$ se neeche. (Rounding tak 1 wala margin bahut paas nahi.)
2. Step size $\eta_t = \frac{1}{\lambda t}$ ke saath:

$$w_{\text{new}} = (1 - \eta_t \lambda)\,w + \frac{\eta_t}{k} \sum_{\text{too close}} y_i\,x_i$$

3. $\|w\|$ $\frac{1}{\sqrt{\lambda}}$ se bada ho to $w$ ko ek number se guna karo jisse uski length theek $\frac{1}{\sqrt{\lambda}}$ ho.

Batch mein ek row ek se zyada baar ho sakti hai; tab har baar gini jaati hai. Jod hamesha $k$ se bhaag hota hai, chahe kuch hi rows bahut paas hon.

**`train_with_shrinking_steps(X, y, lam, batches)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`. `batches` `(T, k)` shape ka integer array hai; pehli row mein step 1 ke row indices, aur aage, 0 se gine. **Aakhri `w` aur saari rows par uska cost $J(w)$ return karo.** Inputs mat badalna.
