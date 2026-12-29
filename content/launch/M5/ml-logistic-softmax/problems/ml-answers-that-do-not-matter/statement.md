Repair the loss and gradient of logistic regression. Student $i$ has $d$ clues $x_{i1}, \dots, x_{id}$ and a result $y_i$: 1 for pass, 0 for fail. With base $b$ and weights $w_1, \dots, w_d$ the score is $z_i$ and the chance of a pass $p_i$:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

The loss is the **mean** over the $n$ students of $-\log$ of the chance given to what really happened, plus a penalty of strength $\lambda$ (`lam`) on the weights, never on $b$:

$$J = \frac{1}{n} \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \sum_{j} w_j^2$$

The program must return $J$, $\frac{\partial J}{\partial b}$ and the slopes $\frac{\partial J}{\partial w_j}$. Its formulas were checked on paper and it never stops with an error. Still:

- The slope for the base is always right.
- With one single student everything is right.
- With more students the loss and the weight slopes are mostly wrong, and if two students **swap their results**, no number changes at all.

**Repair `loss_and_pull(X, y, b, w, lam)`.** `X` has shape `(n, d)`, `w` has shape `(d,)`, and `b` and `lam` are numbers. `y` is cut out of the same table as `X`, as its last column, and has shape `(n, 1)`. **Return the loss, the slope for `b`, and an array** of shape `(d,)` with the slopes for the weights. Do not change the inputs.
