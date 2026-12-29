Compare `R` trained models (**runs**) on the same `n` photos of `d` pixels: compute each run's ELBO and the best run for each weight $\beta$.

**Write `weigh_runs(x, logits, mu, logvar, betas)`.** Shapes: `x` `(n, d)`, `logits` `(R, n, d)`, `mu` and `logvar` `(R, n, k)`, `betas` `(b,)`.

For one photo and one run, both in natural log:

**Picture price.** $l_j$ is the run's logit for pixel $j$, $p_j = 1 / (1 + e^{-l_j})$, and the true brightness $x_j$ is between 0 and 1.

$$\text{rec} = -\sum_{j=1}^{d} \left( x_j \log p_j + (1 - x_j) \log(1 - p_j) \right)$$

**Code price.** The KL divergence of the Gaussian with means $\mu_i$ and log variances $v_i$ from the standard one:

$$\text{kl} = \frac{1}{2} \sum_{i=1}^{k} \left( \mu_i^2 + e^{v_i} - v_i - 1 \right)$$

A run's **loss** for $\beta \ge 0$ is the mean over photos of $\text{rec} + \beta \cdot \text{kl}$. Its **ELBO** is the mean over photos of $-(\text{rec} + \text{kl})$, whatever $\beta$ is.

**Return three arrays:**

- the ELBO of each run, `(R,)`;
- for each beta, the run with the smallest loss, from 0, `(b,)`;
- for each beta, that run's loss, `(b,)`.

Losses within `1e-9` of the smallest are equal; the lowest run number wins. Logits can be as large as 1000 in size, and the answer must still be right.
