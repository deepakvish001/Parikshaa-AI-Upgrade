A shop that sells used bicycles wants to guess prices from $d$ clues, such as age and condition. The guess for bicycle $i$ is $\hat{y}_i = b + w_1 x_{i1} + \ldots + w_d x_{id}$. Here $x_{ij}$ is clue $j$ of bicycle $i$, $w_j$ is the weight of that clue, and $b$ is the base price. How bad the guesses are is told by one number, the **loss**: the average squared miss over all $n$ bicycles, where $y_i$ is the real price of bicycle $i$.

$$L = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

This time you do not solve for the best numbers. You start with $b = 0$ and all $w_j = 0$ and walk downhill in small steps. The slope of the loss in each direction is

$$\frac{\partial L}{\partial b} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)$$

$$\frac{\partial L}{\partial w_j} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i) \, x_{ij}$$

One **step** takes `rate` times its own slope away from every number, from $b$ and from each $w_j$. All slopes of a step are measured at the same place, **before** anything moves.

**Write `walk_downhill(X, y, rate, steps)`.** `X` has shape `(n, d)` and `y` has shape `(n,)`. Return three things: an array of `steps` losses, where number $k$ is the loss just **before** step $k$; then `b` after the last step; then the array of `d` weights after the last step.

The program around your function reads the cases and prints the results.
