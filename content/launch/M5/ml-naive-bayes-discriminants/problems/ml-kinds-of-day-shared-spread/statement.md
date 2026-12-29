Classify days into kinds (fog, rain, clear and so on, `0` to `K - 1`) with linear discriminant analysis. Row `X[i]` holds the `d` readings of day `i`, and `kind[i]` its kind.

Every kind has its own centre, but all share **one** spread matrix. With $n_k$ days of kind $k$ and $\mu_k$ the mean of their rows:

$$S = \frac{1}{n - K} \sum_{k} \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

where $i \in k$ means the days of kind $k$. Each kind gets weights and a bias (natural logarithm):

$$w_k = S^{-1} \mu_k$$

$$b_k = -\frac{1}{2} \mu_k^\top S^{-1} \mu_k + \log \frac{n_k}{n}$$

A new day $x$ gets the kind with the highest score $w_k^\top x + b_k$.

**Write `day_rules(X, kind, K, new)`.** `X` has shape `(n, d)` and `new` shape `(m, d)`. **Return three arrays:** `W` of shape `(K, d)`, `b` of shape `(K,)`, and the kinds of the `m` new days. Kinds whose scores are within `1e-7` of the highest are tied: take the **smallest**. Do not change the inputs.

Every kind has at least one day, and `S` can always be inverted.
