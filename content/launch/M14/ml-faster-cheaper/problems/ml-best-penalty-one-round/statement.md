Choose the ridge penalty by leave-one-out error, without refitting for every left-out row.

**Write `outside_errors(X, y, lams)`.** `X` `(n, p)`, `y` `(n,)`, `lams` `m` penalties $\lambda > 0$ in any order. The guess is $w \cdot x$, no constant term. For a set of trips $w$ minimises

$$\sum_i (y_i - w \cdot x_i)^2 + \lambda \sum_j w_j^2$$

(a sum, not a mean). Leave trip `i` out, fit $w$ on the other $n - 1$ with the same $\lambda$, and guess trip `i`: $g_i$.

$$E(\lambda) = \frac{1}{n} \sum_{i=1}^{n} (y_i - g_i)^2$$

With `n = 1`, $w$ is all zeros.

**Return the best penalty and the array of `m` errors in the order of `lams`.** The best is the **first in the list** whose error is within `0.000001` of the smallest. `p` may exceed `n`. Do not change the inputs.

There can be 1500 trips and 100 penalties; fitting 150,000 times is too slow.
