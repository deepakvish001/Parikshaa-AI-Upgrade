A dance judge's score card is copied by one **sigmoid neuron**. Every performance is one row of `X`, a table with `n` rows and `d` columns, one column per point of the card. The neuron turns row $i$ into a number between 0 and 1:

$$z_i = x_i \cdot w + b \qquad p_i = \frac{1}{1 + e^{-z_i}}$$

Here $x_i$ is the row, $w$ holds one weight per column, $b$ is the bias and $e$ is the base of the natural log. The judge's real decision is $y_i$, which is 0 or 1. The **loss** is the mean squared error over the batch, that is, over all `n` rows:

$$L = \frac{1}{n} \sum_{i=1}^{n} (p_i - y_i)^2$$

One step of **gradient descent** moves every weight and the bias a little against its own slope of the loss. The number $r$ is the learning rate `lr`:

$$w_j \leftarrow w_j - r \cdot \frac{\partial L}{\partial w_j} \qquad b \leftarrow b - r \cdot \frac{\partial L}{\partial b}$$

All slopes are taken at the **old** `w` and `b`.

**Write `nudge(X, y, w, b, lr)`.** Work out the slopes by hand, then code them. `X` has shape `(n, d)`, `y` shape `(n,)`, `w` shape `(d,)`; `b` and `lr` are numbers. Return the new `w`, the new `b` and the loss **before** the step. Do not change the inputs. A score $z_i$ can be in the hundreds of thousands.

The program around your function reads the cases and prints the results.
