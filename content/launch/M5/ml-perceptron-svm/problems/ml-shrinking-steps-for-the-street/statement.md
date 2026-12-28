A bus depot wants to know which buses will be back on time (`1`) and which will be late (`-1`). A bus is a row $x$ of numbers and $y$ is its label. The rule has weights $w$ and no bias. Its cost on all $n$ rows is

$$J(w) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - y_i\,(w \cdot x_i))$$

Here $\lambda$ (the argument `lam`) is the penalty on long weights and $\|w\|$ is the length of $w$.

Training makes $T$ steps. Step $t = 1, 2, \ldots, T$ looks at a small batch of $k$ rows only. All weights are 0 at the start. Each step does this, in this order:

1. With the weights as they are now, find the rows of the batch that are **too close**: their margin $y_i\,(w \cdot x_i)$ is below $1 - 10^{-9}$. (A margin that is 1 up to rounding is not too close.)
2. Shrink the weights and add the push of those rows. The step size is $\eta_t = \frac{1}{\lambda t}$:

$$w_{\text{new}} = (1 - \eta_t \lambda)\,w + \frac{\eta_t}{k} \sum_{\text{too close}} y_i\,x_i$$

3. The best weights are never longer than $\frac{1}{\sqrt{\lambda}}$. So if $\|w\|$ is larger than that, multiply $w$ by one number that makes its length exactly $\frac{1}{\sqrt{\lambda}}$.

A row can stand in a batch more than once. Then it counts each time. The sum is always divided by $k$, also when only some rows are too close.

**Write `train_with_shrinking_steps(X, y, lam, batches)`.** `X` has shape `(n, d)` and `y` has shape `(n,)`. `batches` is an integer array of shape `(T, k)`; its first row holds the row indices of step 1, its second row those of step 2, and so on. Row indices are counted from 0. Return the last `w` and its cost $J(w)$ on all rows. Do not change the inputs.
