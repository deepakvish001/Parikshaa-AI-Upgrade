Ink grains float in a tray with $K$ places where ink likes to gather. The density of the ink is a mixture of round Gaussians: place $k$ has weight $w_k > 0$, centre $m_k$ (a point in $d$ dimensions) and variance $v_k$, the same in every direction. Only the ratios of the weights matter; they need not add up to 1.

We blur this density with noise of size $\sigma$. Place $k$ then keeps its weight and centre and has the variance $v_k + \sigma^2$. The arrow of the blurred density is the gradient of its log by the point:

$$s(x, \sigma) = \nabla_x \log \sum_k w_k \, N(x;\ m_k,\ v_k + \sigma^2)$$

Here $N(x; m, c)$ is the full $d$-dimensional Gaussian density with centre $m$ and variance $c$ in every direction, with its normalising constant.

The grains walk through noise levels $\sigma_1, \ldots, \sigma_L$ in the given order. On level $l$ the step size is $a_l = \epsilon \, \sigma_l^2 / \sigma_L^2$, and each grain makes `T` steps

$$x \leftarrow x + \frac{a_l}{2} \, s(x, \sigma_l) + \sqrt{a_l} \, z$$

where $z$ is given noise, new for each step.

**Write `shaken_walk(X, w, M, var, sigmas, eps, Z)`.** `X` has shape `(n, d)`, `w` and `var` have shape `(K,)`, `M` has shape `(K, d)`, `sigmas` has shape `(L,)`, `eps` is $\epsilon$, and `Z` has shape `(L, T, n, d)`: `Z[l, j]` is the noise of step `j` on level `l`. Return two arrays:

- the last positions, shape `(n, d)`;
- the **share** of each place, shape `(K,)`: for each grain take the chance that it came from place `k` under the density **without blur**, given its last position, then average over the grains.

A grain may be so far out that every density there is 0 in a float; the answer must still be right. Do not change the inputs.
