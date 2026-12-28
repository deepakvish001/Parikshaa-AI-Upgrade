A studio restores old photos. It trained `R` models (**runs**) and tests all of them on the same `n` photos of `d` pixels each. For a photo, a run pays two prices, both in nats (natural log).

**The picture price.** The run gives one raw score $l_j$ (a logit) for each pixel $j$. Its brightness guess is $p_j = 1 / (1 + e^{-l_j})$, and the true brightness $x_j$ is between 0 and 1.

$$\text{rec} = -\sum_{j=1}^{d} \left( x_j \log p_j + (1 - x_j) \log(1 - p_j) \right)$$

**The code price.** The run describes the photo's code by `k` means $\mu_i$ and `k` log variances $v_i$ (natural log of the variance). The price is the KL divergence of this Gaussian from the standard one:

$$\text{kl} = \frac{1}{2} \sum_{i=1}^{k} \left( \mu_i^2 + e^{v_i} - v_i - 1 \right)$$

For a weight $\beta \ge 0$, the **loss** of a run is the mean over the `n` photos of $\text{rec} + \beta \cdot \text{kl}$. The **ELBO** (evidence lower bound) of a run is the mean over the photos of $-(\text{rec} + \text{kl})$, whatever $\beta$ is.

**Write `weigh_runs(x, logits, mu, logvar, betas)`.** The shapes are `x`: `(n, d)`, `logits`: `(R, n, d)`, `mu` and `logvar`: `(R, n, k)`, `betas`: `(b,)`. Return three arrays:

- the ELBO of each run, shape `(R,)`;
- for each beta, the number of the run with the smallest loss, counted from 0, shape `(b,)`;
- for each beta, that run's loss, shape `(b,)`.

Losses within `1e-9` of the smallest one count as equal, and then the lowest run number wins. Scores can be as large as 1000 in size, and the answer must still be right.
