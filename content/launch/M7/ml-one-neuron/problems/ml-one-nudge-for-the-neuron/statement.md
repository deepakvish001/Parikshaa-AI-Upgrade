Do one gradient descent step on a single sigmoid neuron with mean squared error.

For row $i$ of `X` (`n` rows, `d` columns):

$$z_i = x_i \cdot w + b \qquad p_i = \frac{1}{1 + e^{-z_i}}$$

Here $x_i$ is the row, $w$ holds one weight per column, $b$ is the bias and $e$ is the base of the natural log. The truth $y_i$ is 0 or 1. The **loss** is the mean over all `n` rows:

$$L = \frac{1}{n} \sum_{i=1}^{n} (p_i - y_i)^2$$

With learning rate `lr`, written $r$, each weight and the bias move against their own slope:

$$w_j \leftarrow w_j - r \cdot \frac{\partial L}{\partial w_j} \qquad b \leftarrow b - r \cdot \frac{\partial L}{\partial b}$$

All slopes are taken at the **old** `w` and `b`.

**Write `nudge(X, y, w, b, lr)`.** Work out the slopes by hand, then code them. `X` has shape `(n, d)`, `y` shape `(n,)`, `w` shape `(d,)`; `b` and `lr` are numbers.

**Return** the new `w`, the new `b` and the loss **before** the step. Do not change the inputs. A score $z_i$ can be in the hundreds of thousands.
