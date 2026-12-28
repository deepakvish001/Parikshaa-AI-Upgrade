Near its lowest point a loss looks like a bowl with curvatures $h_1, \ldots, h_n$, none of them negative:

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

Gradient descent with one fixed step size $\eta > 0$ repeats $x \leftarrow x - \eta \nabla f(x)$. The start is not known, only that it lies in the unit ball, $\sum_i x_i^2 \le 1$. Let $F_k$ be the largest loss after `k` steps over all such starts.

For a step size, its **count** is the smallest whole number $k \ge 0$ for which the loss is low **and stays low**: $F_k \le \text{eps}$, and also $F_j \le \text{eps}$ for every $j > k$. If there is no such `k`, the count is `-1`.

**Write `steps_until_low(h, etas, eps)`.** `h` and `etas` are 1-D float arrays of lengths `n` and `q`. Return two things: `best`, the smallest count (not `-1`) that any step size $\eta > 0$ at all can reach, and an integer array with the count of each step size in `etas`. Counts can pass one billion. Do not change the inputs.
