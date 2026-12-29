Factor a symmetric table as $S = L L^\top$ and solve $S w = b$, or report the row where no such factor exists.

`S` is `n × n` with $S_{ij} = S_{ji}$. A **root** of `S` is an `n × n` table `L` with zeros above the diagonal and **positive** numbers on it such that for all $i, j$

$$S_{ij} = \sum_{m=0}^{n-1} L_{im} \cdot L_{jm}$$

There is never more than one root, and sometimes none. Then look at the first `k + 1` rows and columns of `S` alone, for `k = 0, 1, 2, ...`. The first `k` whose corner has no root is the **stuck row**.

**Write `root_and_mix(S, b)`.** `S` is an `n × n` float array and `b` a 1-D float array of length `n`.

**Return a pair:**

- `(L, w)` when `S` has a root, where `w` is the 1-D array with $S w = b$;
- `(None, k)` when it has none, where `k` is the stuck row, counted from 0.

Rounding can turn a true 0 into something like `1e-15`. So a row is also stuck when the **square** of its diagonal number $L_{kk}$ comes out at most $10^{-9}$ times the largest absolute value in `S`. No test comes near this line.

All of NumPy is allowed, `np.linalg` too, but no ready call names the stuck row. Do not change the inputs. The surrounding program reads the cases and prints the results.
