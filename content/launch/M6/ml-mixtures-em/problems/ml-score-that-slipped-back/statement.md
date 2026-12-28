A tea company fits `k` Gaussian groups to `n` stalls on a map. The method is the usual one: share every stall out between the groups, refit the groups from the shares, repeat. After each round it writes down the log-likelihood of all stalls.

**This score must never fall from one round to the next.** In the program you are given it sometimes does. On round groups of a middling size nobody noticed; on long, tilted or wide groups the score climbs, slips back, and the final groups are wrong too. There may be more than one mistake.

This is what the program should do:

1. Start with weights $1/k$, the given means, and the covariance $\text{spread} \cdot I$ for every group.
2. With the present values, find for every stall $x_i$ and group $j$ the weighted density $w_j \, N(x_i; \mu_j, C_j)$, where in two dimensions

$$N(x; \mu, C) = \frac{1}{2 \pi \sqrt{\det C}} \exp\left(-\frac{1}{2} (x - \mu)^\top C^{-1} (x - \mu)\right)$$

3. Append $\sum_i \log \sum_j w_j N(x_i; \mu_j, C_j)$, with the natural log, to `history`.
4. After `rounds` refits, stop here. Otherwise the shares are the densities of a stall divided by their sum. Refit: the weight is the mean share, the mean is the share-weighted mean, and the covariance is the share-weighted mean of $(x_i - \mu_j)(x_i - \mu_j)^\top$ around the **new** mean. Go back to step 2.

**Repair `fit_clouds(x, means, spread, rounds)`.** `x` has the shape `(n, 2)` and `means` the shape `(k, 2)`. Return `history` with `rounds + 1` values, and the final weights `(k,)`, means `(k, 2)` and covariances `(k, 2, 2)`. You may also write it anew.
