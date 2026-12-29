Gaussian mixture se annealed Langevin dynamics se sample karo, phir samples mein har component ka hissa nikaalo.

**`shaken_walk(X, w, M, var, sigmas, eps, Z)` likho.** `X` `(n, d)`, `w`, `var` `(K,)`, `M` `(K, d)`, `sigmas` `(L,)`, `eps` = $\epsilon$, `Z` `(L, T, n, d)`: `Z[l, j]` level `l` ke step `j` ka noise hai.

Component $k$ ka weight $w_k > 0$ (sirf ratios matter karte hain; jod 1 hona zaroori nahi), centre $m_k$ aur har disha mein variance $v_k$ hai. $\sigma$ se blur karne par variance $v_k + \sigma^2$. Arrow hai

$$s(x, \sigma) = \nabla_x \log \sum_k w_k \, N(x;\ m_k,\ v_k + \sigma^2)$$

$N(x; m, c)$ poori $d$-dimensional normalised Gaussian density hai.

Levels $\sigma_1, \ldots, \sigma_L$ par order mein chalo. Level $l$ par step size $a_l = \epsilon \, \sigma_l^2 / \sigma_L^2$, aur har grain `T` steps karta hai:

$$x \leftarrow x + \frac{a_l}{2} \, s(x, \sigma_l) + \sqrt{a_l} \, z$$

$z$ diya hua noise hai.

**Do arrays return karo:**

- aakhri positions `(n, d)`;
- har component ka **share** `(K,)`: har grain ka **bina blur** wali density mein, uski aakhri position dekhkar, `k` se aane ka chance, grains par average.

Grain itna door ho sakta hai ki float mein har density 0 ho; jawab tab bhi sahi hona chahiye. Inputs ko mat badalna.
