Fit the symmetric whitening matrix on `X` and apply it to the new rows `Z`.

`X` holds `d` measurements of each of `n` customers. With $\mu$ as the mean row of `X`:

$$C = \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)(x_i - \mu)^\top, \qquad M = C + \text{eps} \cdot I$$

`eps` keeps things stable when a measurement never changes. A row $x$ is evened out as $(x - \mu) W$, where the `(d, d)` table $W$ must satisfy $W^\top M W = I$.

Many such $W$ exist. Take the one that moves the data least. It is the only one with both properties:

- $W$ is symmetric;
- $v^\top W v > 0$ for every non-zero $v$.

**Write `even_out(X, Z, eps)`.** `X` is an `(n, d)` float array and `Z` a `(q, d)` float array of new customers. Find $\mu$ and $W$ from `X` only.

**Return the `(q, d)` array of the evened out rows of `Z`.** Every ready `np.linalg` call is allowed.
