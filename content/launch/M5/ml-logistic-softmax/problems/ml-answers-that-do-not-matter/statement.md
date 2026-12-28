**Find the bug.** A typing institute guesses who will pass the clerk's typing test. Student $i$ has $d$ clues $x_{i1}, \dots, x_{id}$ and a result $y_i$: 1 for pass, 0 for fail. With a base $b$ and weights $w_1, \dots, w_d$ the student has the score $z_i$, and the chance of a pass is $p_i$:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

The loss is the **mean** over the $n$ students of $-\log$ of the chance given to what really happened, plus a penalty of strength $\lambda$ (`lam` in the program) on the weights, never on $b$:

$$J = \frac{1}{n} \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \sum_{j} w_j^2$$

The program must return $J$, its slope $\frac{\partial J}{\partial b}$ and its slopes $\frac{\partial J}{\partial w_j}$. The formulas in it were checked on paper and the program never stops with an error. Still, the institute saw this:

- The slope for the base is always right.
- With one single student everything is right.
- With more students the loss and the slopes of the weights are mostly wrong. Even stranger: if two students **swap their results**, no number changes at all.

**Repair `loss_and_pull(X, y, b, w, lam)`.** `X` has shape `(n, d)`, `w` has shape `(d,)`, and `b` and `lam` are numbers. `y` is cut out of the same table as `X`, as its last column, and has shape `(n, 1)`. Return three things: the loss, the slope for `b`, and an array of shape `(d,)` with the slopes for the weights. Do not change the inputs.

The starter holds the broken function. You may repair it or write it again. The program around it reads the cases and prints the results, and it has no mistake.
