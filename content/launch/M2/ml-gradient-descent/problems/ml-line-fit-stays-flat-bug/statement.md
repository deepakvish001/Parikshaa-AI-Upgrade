Repair `fit_line(x, y, rate, steps)`, which fits a straight line with batch gradient descent.

The line is $\hat{y} = w x + b$ and the loss

$$L(w, b) = \frac{1}{n} \sum_{i=1}^{n} (w x_i + b - y_i)^2$$

Both start at 0. One step uses all points: take the slopes for $w$ and $b$, **both at the present line**, then

$$w_{\text{new}} = w - \text{rate} \cdot \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b - \text{rate} \cdot \frac{\partial L}{\partial b}$$

The starter runs without error but is **wrong**:

- When the `x` values have mean 0, the line stays flat for ever, however clearly the points rise.
- For points (0, 1), (1, 3), (2, 5) with rate 0.1, one step by hand gives $w = 0.866667$ and $b = 0.6$. The program gives $0.6$ and $0.48$.

**Repair `fit_line(x, y, rate, steps)`** so that it **returns `w` and `b`, two plain numbers, after exactly `steps` steps.** `x` has shape `(n, 1)`, a one-column table; `y` has shape `(n,)`. Leave both unchanged. With `steps = 0` the answer is 0 and 0.

The surrounding program reads the cases and prints the results.
