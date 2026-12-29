Gaussian data ke liye diffusion flow par seedha exact jump karo, kai jumps mein sample karo, aur naapo ki diya network kitna inconsistent hai.

Saaf photos $d$ dimensions mein Gaussian hain, mean $\mu$, covariance $S$ (symmetric, koi negative eigenvalue nahi, singular ho sakta hai). Noise level $\sigma$ har number mein $\sigma^2$ variance ka independent noise jodta hai, density $p_\sigma$ banti hai. Photo is flow par chalti hai:

$$\frac{dx}{d\sigma} = -\sigma \, \nabla_x \log p_\sigma(x)$$

**Home** $f(x, \sigma)$ wo jagah hai jahan level $\sigma$ par $x$ se chala flow level $\epsilon > 0$ par pahunchta hai.

**`jump_home(mu, S, eps, levels, X, noise, a, W, b)` likho.** `levels` $\sigma_1 > \sigma_2 > \dots > \sigma_m > \epsilon$, shape `(m,)`; `X` `(n, d)` level $\sigma_1$ par; `noise` `(m - 1, n, d)`, `noise[0]` $z_2$ hai.

**Return karo:**

1. `home` `(n, d)`: har row ka $f(x, \sigma_1)$.
2. `final` `(n, d)`: $y = f(x, \sigma_1)$ se shuru; $i = 2, \dots, m$ ke liye unit noise $z_i$ ka multiple jodo taaki level $\epsilon$ se theek $\sigma_i$ tak uthe (independent variances judte hain), phir $y$ ko uska home banao.
3. `worst`: starter ka `guess(x, sigma, eps, a, W, b)` `(n, d)` aur ek level leta hai, `(n, d)` deta hai. Ise har start ki exact flow line par $\sigma_1, \dots, \sigma_m$ aur $\epsilon$ par chalao. Ek line ke in `m + 1` guesses mein se **kisi bhi do** ke beech sabse badi Euclidean doori return karo, saare starts par.

Jawab exact hona chahiye: chhote steps mein chala flow kaafi paas nahi hota. Inputs ko mat badalna.
