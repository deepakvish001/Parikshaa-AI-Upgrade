Predict with a factorisation machine and take one gradient step, doing work that grows like $n \cdot k$, not $n^2$.

A trip is a row of `n` numbers, $y$ how full it was. Column $i$ has a weight $w_i$ and a row $v_i$ of `k` numbers; the pair $i, j$ has weight $v_i \cdot v_j$:

$$\hat y(x) = w_0 + \sum_i w_i x_i + \sum_{i < j} (v_i \cdot v_j) \, x_i x_j$$

Each pair of **different** columns counts once. Over `m` trips:

$$L = \frac{1}{2m} \sum_{r=1}^{m} (\hat y_r - y_r)^2 + \frac{\text{reg}}{2} \left( \sum_i w_i^2 + \sum_i \|v_i\|^2 \right)$$

$w_0$ is not in the penalty.

**Write `pair_model_step(X, y, w0, w, V, rate, reg)`.** `X` has shape `(m, n)`, `y` `(m,)`, `w` `(n,)`, `V` `(n, k)`. **Return four things:** the guesses for all trips **before** the step, and the new `w0`, `w`, `V` after **one** step, new = old − rate · slope of $L$, slopes at the old numbers. Do not change the inputs.

There may be 2000 columns, nearly two million pairs per trip.
