We fit a straight line $\hat{y} = w x + b$ to `n` points. The loss is the mean of the squared mistakes:

$$L(w, b) = \frac{1}{n} \sum_{i=1}^{n} (w x_i + b - y_i)^2$$

Here $w$ is the tilt of the line and $b$ its height at $x = 0$. Both start at 0. One step of **batch gradient descent** uses all points: it takes the slope of the loss for $w$ and the slope for $b$, **both at the present line**, and then

$$w_{\text{new}} = w - \text{rate} \cdot \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b - \text{rate} \cdot \frac{\partial L}{\partial b}$$

The starter holds a program that should do this. It runs without an error, but it is **wrong**:

- For points whose `x` values have the mean 0, the line stays flat for ever, however clearly the points rise.
- For the points (0, 1), (1, 3), (2, 5) with rate 0.1, one step by hand gives $w = 0.866667$ and $b = 0.6$. The program gives $0.6$ and $0.48$.

**Repair `fit_line(x, y, rate, steps)`** so that it returns `w` and `b`, two plain numbers, after exactly `steps` steps. `x` has shape `(n, 1)`, a table with one column, as our data tool gives it. `y` has shape `(n,)`. Leave both as they are. With `steps = 0` the answer is 0 and 0.

The program around your function reads the cases and prints the results.
