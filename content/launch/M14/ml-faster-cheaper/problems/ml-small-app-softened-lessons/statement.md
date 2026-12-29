Compute a distillation loss and its gradient: a small model learns from a big one and from true labels.

**Write `lesson(Z, V, y, T, a)`.** `Z` and `V` are float arrays `(n, c)`: scores of the small and big model; `y` integer array of length `n`; `T`, `a` floats. For scores $v$ (big) and $z$ (small), with softness $T$:

$$p_j = \frac{\exp(v_j / T)}{\sum_k \exp(v_k / T)} \qquad q_j = \frac{\exp(z_j / T)}{\sum_k \exp(z_k / T)}$$

With $s$ the small model's chances at softness `1`, $y$ the true kind, natural log:

$$\ell = (1 - a) \cdot (-\log s_y) + a \cdot T^2 \cdot \sum_j p_j \log \frac{p_j}{q_j}$$

A photo with true kind `-1` has none: its first part is `0`, the second stays, still times $a$. $L$ is the mean of $\ell$ over **all** `n` photos.

**Return $L$ and the `(n, c)` array of $\partial L / \partial Z_{ij}$.**

Scores can be as large as `2000`, where $\exp$ overflows, but the answers are ordinary numbers. Where $p_j$ is so small it counts as `0`, its term is `0`. Do not change the inputs.
