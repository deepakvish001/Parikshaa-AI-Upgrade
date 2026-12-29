Predict with a kernel ridge model on up to 20000 rows, where a table of all pairs does not fit in memory, by replacing the kernel with an average of waves.

The kernel $k(x, z)$ is a product over the `d` columns of $h(\delta)$, where $\delta$ is the difference in that column. There are three kinds:

- `square`: $h(\delta) = \exp(-\gamma \delta^2)$
- `city`: $h(\delta) = \exp(-\gamma |\delta|)$
- `peak`: $h(\delta) = \frac{1}{1 + \gamma^2 \delta^2}$

For each kind there is exactly one continuous probability law, symmetric around 0, for a random frequency $\omega$ with

$$\mathbb{E}[\cos(\omega \delta)] = h(\delta) \text{ for every } \delta$$

Let $F$ be its distribution function, $F(w) = P(\omega \le w)$. You get a table `U` of shape `(D, d)` with numbers between 0 and 1. The frequency $\omega_{jc}$ is the number with $F(\omega_{jc}) = U_{jc}$. The kernel is replaced by

$$\hat{k}(x, z) = \frac{1}{D} \sum_{j=1}^{D} \cos(\omega_j \cdot (x - z))$$

where $\omega_j$ is row $j$. With $\hat{K}$ the `n` by `n` table of $\hat{k}$ between the known rows, the prediction for a new row $x$ is

$$f(x) = \sum_{i=1}^{n} \alpha_i \hat{k}(x, x_i), \quad (\hat{K} + \lambda I) \alpha = y$$

**Write `wave_predict(X, y, new, kind, gamma, lam, U)`.** `X` has shape `(n, d)`, `y` length `n`, `new` shape `(m, d)`, and `kind` is one of the three words. **Return the `m` predictions.** No mean is taken off `y`. Do not change the inputs.

`statistics.NormalDist().inv_cdf(p)` from the standard library gives the number below which a standard normal value falls with probability `p`.
