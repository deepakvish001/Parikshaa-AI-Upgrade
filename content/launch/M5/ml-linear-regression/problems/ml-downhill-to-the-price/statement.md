Fit a price model by gradient descent. The guess for bicycle $i$ is $\hat{y}_i = b + w_1 x_{i1} + \ldots + w_d x_{id}$, with clues $x_{ij}$, weights $w_j$ and base price $b$. The **loss** is the average squared miss over all $n$ bicycles, where $y_i$ is the real price:

$$L = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

Start with $b = 0$ and all $w_j = 0$. The slopes of the loss are

$$\frac{\partial L}{\partial b} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)$$

$$\frac{\partial L}{\partial w_j} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i) \, x_{ij}$$

One **step** takes `rate` times its own slope away from every number, from $b$ and from each $w_j$. All slopes of a step are measured at the same place, **before** anything moves.

**Write `walk_downhill(X, y, rate, steps)`.** `X` has shape `(n, d)` and `y` shape `(n,)`. **Return three things:** an array of `steps` losses, where number $k$ is the loss just **before** step $k$; then `b` after the last step; then the array of `d` weights after the last step.
