Repair a Gaussian mixture EM whose log-likelihood sometimes falls, which **must never happen**. On long, tilted or wide groups the final groups are wrong too. There may be more than one mistake.

The program should:

1. Start with weights $1/k$, the given means, and covariance $\text{spread} \cdot I$ for every group.
2. For every point $x_i$ and group $j$, find the weighted density $w_j \, N(x_i; \mu_j, C_j)$, where in two dimensions

$$N(x; \mu, C) = \frac{1}{2 \pi \sqrt{\det C}} \exp\left(-\frac{1}{2} (x - \mu)^\top C^{-1} (x - \mu)\right)$$

3. Append $\sum_i \log \sum_j w_j N(x_i; \mu_j, C_j)$ (natural log) to `history`.
4. After `rounds` refits, stop here. Otherwise the shares are a point's densities divided by their sum. Refit: the weight is the mean share, the mean the share-weighted mean, the covariance the share-weighted mean of $(x_i - \mu_j)(x_i - \mu_j)^\top$ around the **new** mean. Go back to step 2.

**Repair `fit_clouds(x, means, spread, rounds)`.** `x` has shape `(n, 2)`, `means` shape `(k, 2)`. **Return `history`** with `rounds + 1` values, **and the final weights `(k,)`, means `(k, 2)` and covariances `(k, 2, 2)`**. You may also write it anew.
