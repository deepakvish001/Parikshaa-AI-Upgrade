Nobody knows a good step size in advance. A safe habit is to try a large step first and to make it smaller until the loss falls by enough. You will do this for many starting points at once.

The loss of a weight vector $w$ on $n$ rows is the mean of a smooth kind of absolute miss:

$$f(w) = \frac{1}{n} \sum_{i=1}^{n} \left( \sqrt{1 + r_i^2} - 1 \right), \quad r_i = x_i \cdot w - y_i$$

For one start $w$ let $g = \nabla f(w)$. The steps to try, in this order, are $s_0,\ s_0 q,\ s_0 q^2,\ \dots,\ s_0 q^{m}$, where $m$ is `most`. A step $s$ is **good** when

$$f(w - s g) \le f(w) - c \cdot s \cdot \|g\|^2$$

**Write `first_good_steps(X, y, W, s0, q, c, most)`.** `X` has shape `(n, d)`, `y` has shape `(n,)` and `W` has shape `(p, d)`: every row of `W` is one start. Return two arrays of shape `(p,)`:

- `steps`: for each start, the first good step in the list. It is `0` when no step in the list is good, and also when every entry of $g$ is 0.
- `losses`: the loss after that step has been taken, which is $f(w)$ itself when the step is `0`.

Every start has its own step. Do not change the inputs. The program around your function reads the cases and prints the results.
