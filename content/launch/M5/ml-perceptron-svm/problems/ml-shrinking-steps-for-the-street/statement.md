Train a linear SVM without bias by projected subgradient steps on small batches, with a shrinking step size.

A row $x$ has label $y$ (`1` on time, `-1` late). The cost on all $n$ rows is

$$J(w) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - y_i\,(w \cdot x_i))$$

Here $\lambda$ (`lam`) is the penalty and $\|w\|$ the length of $w$. All weights are 0 at the start. Step $t = 1, 2, \ldots, T$ looks at a batch of $k$ rows and does, in order:

1. With the present weights, find the batch rows that are **too close**: their margin $y_i\,(w \cdot x_i)$ is below $1 - 10^{-9}$. (A margin that is 1 up to rounding is not too close.)
2. With step size $\eta_t = \frac{1}{\lambda t}$:

$$w_{\text{new}} = (1 - \eta_t \lambda)\,w + \frac{\eta_t}{k} \sum_{\text{too close}} y_i\,x_i$$

3. If $\|w\|$ is larger than $\frac{1}{\sqrt{\lambda}}$, multiply $w$ by one number that makes its length exactly $\frac{1}{\sqrt{\lambda}}$.

A row can stand in a batch more than once; it then counts each time. The sum is always divided by $k$, also when only some rows are too close.

**Write `train_with_shrinking_steps(X, y, lam, batches)`.** `X` has shape `(n, d)`, `y` shape `(n,)`. `batches` is an integer array of shape `(T, k)`; row 1 holds the row indices of step 1, and so on, counted from 0. **Return the last `w` and its cost $J(w)$** on all rows. Do not change the inputs.
