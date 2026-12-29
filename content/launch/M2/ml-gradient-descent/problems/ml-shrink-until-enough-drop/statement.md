For each starting point, find the first step size in a shrinking list that lowers the loss enough.

$$f(w) = \frac{1}{n} \sum_{i=1}^{n} \left( \sqrt{1 + r_i^2} - 1 \right), \quad r_i = x_i \cdot w - y_i$$

For a start $w$, let $g = \nabla f(w)$. Try the steps $s_0,\ s_0 q,\ s_0 q^2,\ \dots,\ s_0 q^{m}$ in this order, where $m$ is `most`. A step $s$ is **good** when

$$f(w - s g) \le f(w) - c \cdot s \cdot \|g\|^2$$

**Write `first_good_steps(X, y, W, s0, q, c, most)`.** `X` has shape `(n, d)`, `y` `(n,)` and `W` `(p, d)`: each row is one start.

**Return two arrays of shape `(p,)`:**

- `steps`: each start's first good step, or `0` when none in the list is good, or when every entry of $g$ is 0;
- `losses`: the loss after taking that step, which is $f(w)$ itself when the step is `0`.

Every start has its own step. Do not change the inputs. The surrounding program reads the cases and prints the results.
