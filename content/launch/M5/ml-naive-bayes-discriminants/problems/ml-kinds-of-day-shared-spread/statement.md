A weather station has `n` past days. Row `X[i]` holds the `d` readings of day `i`, and `kind[i]` says what kind of day it was: fog, rain, clear and so on, written as 0 to `K - 1`.

Every kind has its own centre, but all kinds share **one** spread matrix. Let $n_k$ be the number of days of kind $k$ and $\mu_k$ the mean of their rows. The shared matrix is

$$S = \frac{1}{n - K} \sum_{k} \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

where $i \in k$ means the days of kind $k$. Each kind then gets one weight for each reading and one bias, with the natural logarithm:

$$w_k = S^{-1} \mu_k$$

$$b_k = -\frac{1}{2} \mu_k^\top S^{-1} \mu_k + \log \frac{n_k}{n}$$

A new day $x$ is given the kind with the highest score $w_k^\top x + b_k$.

**Write `day_rules(X, kind, K, new)`.** `X` has shape `(n, d)` and `new` has shape `(m, d)`. Return three arrays: `W` of shape `(K, d)`, `b` of shape `(K,)`, and the kinds of the `m` new days. Kinds whose scores are within `1e-7` of the highest are tied: take the **smallest** kind. Do not change the inputs.

Every kind has at least one day, and `S` can always be inverted.
