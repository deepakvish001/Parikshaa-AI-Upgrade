Attention gives a little weight to words that do not matter. One cure: every head makes **two** attention maps and takes the second away from the first. Noise that sits in both maps then goes away.

There are `H` heads. A row of `Q` holds `2 · H · d` numbers, head after head. Inside a head the first `d` numbers are the query $q^1$ of the first map and the next `d` the query $q^2$ of the second map. `K` is laid out in the same way. A row of `V` holds `H · e` numbers, `e` for each head. In each head:

$$A^1_{ts} = \text{softmax}_{s \le t}(q^1_t \cdot k^1_s / \sqrt{d}), \qquad A^2_{ts} = \text{softmax}_{s \le t}(q^2_t \cdot k^2_s / \sqrt{d})$$

Token $t$ hears only tokens $s \le t$, and each softmax runs over those. Every head has its own factor $\lambda$, built from its four vectors $a, b, c, g$ of `d` numbers and the start value $\lambda_0$, which all heads share:

$$\lambda = \exp(a \cdot b) - \exp(c \cdot g) + \lambda_0, \qquad x_t = \sum_{s \le t} (A^1_{ts} - \lambda A^2_{ts}) \, v_s$$

Then the `e` numbers of $x_t$ are brought to a common size, **for each token and each head alone**, and scaled with the start value:

$$o_t = (1 - \lambda_0) \cdot \frac{x_t}{\sqrt{\text{mean}(x_t^2) + 0.00001}}$$

**Write `difference_attention(Q, K, V, L, lam0)`.** `Q` and `K` have shape `(n, 2·H·d)`, `V` has shape `(n, H·e)`, and `L` has shape `(H, 4, d)` with the vectors $a, b, c, g$ of each head in this order. Return the outputs with the heads side by side, shape `(n, H·e)`.
