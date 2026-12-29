For gradient descent on a quadratic bowl, find how many steps each step size needs for the worst-case loss to get low and stay low.

**Write `steps_until_low(h, etas, eps)`.** `h`, `etas` are 1-D float arrays, lengths `n` and `q`; all curvatures $h_i \ge 0$.

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

One step: $x \leftarrow x - \eta \nabla f(x)$, $\eta > 0$. The start is unknown, with $\sum_i x_i^2 \le 1$. $F_k$ is the largest loss after `k` steps over all starts.

A step size's **count** is the smallest whole $k \ge 0$ with $F_k \le \text{eps}$ and $F_j \le \text{eps}$ for every $j > k$; `-1` if none.

**Return two things:** `best`, the smallest count (not `-1`) reachable by **any** step size $\eta > 0$, and an integer array with the count of each step size in `etas`. Counts can pass one billion. Do not change the inputs.
