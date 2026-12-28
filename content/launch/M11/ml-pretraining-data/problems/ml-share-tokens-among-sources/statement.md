The cleaned archive has `m` sources: city papers, village weeklies, old magazines. Source `i` holds $T_i$ tokens. A training run will read exactly `B` tokens, and no source may be read more than `E` times over, so source `i` can give at most $c_i = E \cdot T_i$ tokens.

The **wanted share** of a source grows with its size, softened by a temperature $\tau$:

$$q_i = \frac{T_i^{1/\tau}}{\sum_j T_j^{1/\tau}}$$

The tokens $x_i$ taken from each source follow one common level $\lambda$, and a source that reaches its limit just stops there:

$$x_i = \min(c_i,\ \lambda \cdot q_i), \qquad \sum_i x_i = B$$

There is exactly one such set of $x_i$. If even all the limits together are less than `B`, there is none.

**Write `share_budget(T, B, E, tau)`.** `T` is a 1-D integer array. Return the 1-D float array of the $x_i$, or `None` when `B` cannot be reached. Do not change `T`.
