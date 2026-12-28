A ferry office guesses how full a trip will be, in hundreds of passengers. A trip is a row of `n` numbers: is it Sunday, how hard it rains, is there a fair, and so on. Things also act **together**: rain on a Sunday empties the boat, rain on a school day fills it. A free weight for every pair would need far too many numbers, so each column $i$ gets a short row $v_i$ of `k` numbers, and the weight of the pair $i, j$ is $v_i \cdot v_j$:

$$\hat y(x) = w_0 + \sum_i w_i x_i + \sum_{i < j} (v_i \cdot v_j) \, x_i x_j$$

Each pair of two **different** columns counts once. The loss over the `m` trips is

$$L = \frac{1}{2m} \sum_{r=1}^{m} (\hat y_r - y_r)^2 + \frac{\text{reg}}{2} \left( \sum_i w_i^2 + \sum_i \|v_i\|^2 \right)$$

Note that $w_0$ is not in the penalty.

**Write `pair_model_step(X, y, w0, w, V, rate, reg)`.** `X` has shape `(m, n)`, `y` shape `(m,)`, `w` shape `(n,)`, `V` shape `(n, k)`. Return four things: the guesses for all trips **before** the step, and the new `w0`, `w` and `V` after **one** gradient step, new = old − rate · slope of $L$. All slopes are taken at the old numbers. Do not change the inputs.

There may be 2000 columns, so nearly two million pairs in a trip. Your work for one trip should grow like $n \cdot k$, not like $n^2$. The program around your function reads the cases and prints the results.
