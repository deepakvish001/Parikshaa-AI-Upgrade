Replace a weight matrix $W$ with two thinner ones $AB$, using the smallest width that keeps the error within a limit.

**Write `thin_pair(W, eps, batch)`.** $W$ is `(m, n)`; $A$ is `(m, k)`, $B$ `(k, n)`, with `k` at least `1`, at most the smaller of `m` and `n`.

$$e = \frac{\|W - AB\|_F}{\|W\|_F}, \qquad \|M\|_F = \sqrt{\sum_{i,j} M_{ij}^2}$$

If $W$ is all zeros, $e$ is `0` when $AB$ is all zeros too.

Find the **smallest** width $k$ for which some pair has $e \le \text{eps} + 10^{-9}$, and for this width a pair with the **smallest possible** error.

**Return four things:**

- `A` `(m, k)` and `B` `(k, n)` (any pair with the smallest error);
- `thin`: `True` when the pair needs **strictly fewer** multiplications: one input costs $k(m + n)$ with the pair, $m \cdot n$ without;
- the multiplications for `batch` inputs, with the pair if `thin`, else with the thick layer.

Do not change `W`.
