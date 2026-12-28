The route model in a parcel app has one thick layer: a weight matrix $W$ of shape `(m, n)`. The team wants to put two thin layers in its place, a matrix $A$ of shape `(m, k)` and a matrix $B$ of shape `(k, n)`, so that $AB$ is close to $W$. The width $k$ is at least `1` and at most the smaller of `m` and `n`.

How far off the pair is, is measured by the relative error

$$e = \frac{\|W - AB\|_F}{\|W\|_F}, \qquad \|M\|_F = \sqrt{\sum_{i,j} M_{ij}^2}$$

If $W$ is all zeros, $e$ is `0` when $AB$ is all zeros too.

**Write `thin_pair(W, eps, batch)`.** Find the **smallest** width $k$ for which some pair has $e \le \text{eps} + 10^{-9}$, and for this width a pair with the **smallest possible** error. Return four things:

- `A` of shape `(m, k)` and `B` of shape `(k, n)`; any pair with the smallest error is fine;
- `thin`, which is `True` when the pair needs **strictly fewer** multiplications than the thick layer. One input costs $k(m + n)$ with the pair and $m \cdot n$ without it;
- the multiplications for `batch` inputs, with the pair if `thin` is `True` and with the thick layer otherwise.

Do not change `W`. The program around your function reads the cases, works out $e$ from your `A` and `B`, and prints the results.
