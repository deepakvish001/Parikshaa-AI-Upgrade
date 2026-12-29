Ridge regression has a separate penalty per column. Compute the validation error and its exact slope with respect to each penalty.

**Write `dial_slopes(X, y, X2, y2, k)`.** `X` `(n, d)`, `X2` `(m, d)`, the others 1-D. Column $j$ has dial $k_j$, charging $e^{k_j} w_j^2$; the base $b$ is not charged. Training picks $w$, $b$ minimising

$$\frac{1}{n} \sum_{i=1}^{n} (w \cdot x_i + b - y_i)^2 + \sum_{j=1}^{d} e^{k_j} w_j^2$$

on `X`, `y`. The **mark** on `X2`, `y2`, without charge (lower is better):

$$S = \frac{1}{m} \sum_{i=1}^{m} (w \cdot x_i + b - y_i)^2$$

**Return the mark $S$ and an array of `d` slopes**

$$\frac{\partial S}{\partial k_j}$$

how fast the mark changes when only dial $j$ is turned a little and $w$, $b$ are picked again. They must be exact up to rounding, and `d` can be large. Do not change the inputs.
