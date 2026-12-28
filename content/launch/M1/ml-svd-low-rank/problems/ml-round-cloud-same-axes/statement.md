A tailor keeps `d` measurements of each of `n` customers in the table `X`. They repeat each other: a long arm mostly comes with a long back. Before comparing people he wants to make the measurements **even**: every one with the same spread, and no two of them moving together.

With $\mu$ as the mean row of `X`, the table of spreads is

$$C = \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)(x_i - \mu)^\top, \qquad M = C + \text{eps} \cdot I$$

`eps` keeps things calm when a measurement never changes. A row $x$ is evened out by $(x - \mu) W$, where the `(d, d)` table $W$ must satisfy $W^\top M W = I$.

Many tables $W$ do that, and most of them also turn the cloud of customers, so that the new column 1 is no longer an arm. The tailor wants the one that moves the cloud least. It is the only one with these two properties:

- $W$ is symmetric
- $v^\top W v > 0$ for every $v$ that is not zero

**Write `even_out(X, Z, eps)`.** `X` is an `(n, d)` float array and `Z` a `(q, d)` float array with new customers. Find $\mu$ and $W$ from `X` only. Return the `(q, d)` array of the evened out rows of `Z`.

Every ready call of `np.linalg` is allowed.
