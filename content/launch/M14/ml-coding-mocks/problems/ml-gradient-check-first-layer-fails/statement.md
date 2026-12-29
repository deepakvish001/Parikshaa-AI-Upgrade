Repair `loss_and_slopes(x, y, w1, b1, w2, b2)`, a two-layer network's loss and gradients. A numerical check agrees for `w2` and `b2` but mostly not for `w1` and `b1`. The loss and the last two gradients are right; there is more than one fault.

Shapes: `x` `(n, d)`, `y` `(n, m)`, `w1` `(d, h)`, `b1` `(h,)`, `w2` `(h, m)`, `b2` `(m,)`.

$$Z = X W_1 + b_1, \quad H = \max(Z, 0), \quad P = H W_2 + b_2$$

The maximum is element by element; $b_1$, $b_2$ are added to every row.

$$L = \frac{1}{n} \sum_{i=1}^{n} \frac{1}{2} \|P_i - Y_i\|^2$$

A **slope** is $\partial L / \partial w$. Where a number of $Z$ is exactly 0, take the slope of $\max(z, 0)$ as 0.

**Return the loss and the slopes for `w1`, `b1`, `w2`, `b2`**, each shaped like its array. Do not change the inputs.
