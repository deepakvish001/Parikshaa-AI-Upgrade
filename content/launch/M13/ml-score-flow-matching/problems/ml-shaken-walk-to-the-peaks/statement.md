Sample with annealed Langevin dynamics from a Gaussian mixture, then find each component's share of the samples.

**Write `shaken_walk(X, w, M, var, sigmas, eps, Z)`.** `X` `(n, d)`, `w`, `var` `(K,)`, `M` `(K, d)`, `sigmas` `(L,)`, `eps` = $\epsilon$, `Z` `(L, T, n, d)`: `Z[l, j]` is the noise of step `j` on level `l`.

Component $k$ has weight $w_k > 0$ (only ratios matter; they need not add up to 1), centre $m_k$ and variance $v_k$ in every direction. Blurred by $\sigma$, its variance is $v_k + \sigma^2$. The arrow is

$$s(x, \sigma) = \nabla_x \log \sum_k w_k \, N(x;\ m_k,\ v_k + \sigma^2)$$

$N(x; m, c)$ is the full $d$-dimensional normalised Gaussian density.

Go through levels $\sigma_1, \ldots, \sigma_L$ in order. On level $l$ the step size is $a_l = \epsilon \, \sigma_l^2 / \sigma_L^2$, and each grain makes `T` steps

$$x \leftarrow x + \frac{a_l}{2} \, s(x, \sigma_l) + \sqrt{a_l} \, z$$

with $z$ the given noise.

**Return two arrays:**

- the last positions `(n, d)`;
- the **share** `(K,)` of each component: each grain's chance of coming from `k` under the density **without blur**, given its last position, averaged over grains.

A grain may be so far out that every density is 0 in a float; the answer must still be right. Do not change the inputs.
