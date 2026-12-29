Find the least-squares price model for mango crates from several clues. Crate $i$ has $d$ clues $x_{i1}, \ldots, x_{id}$, and the guess is

$$\hat{y}_i = b + w_1 x_{i1} + w_2 x_{i2} + \ldots + w_d x_{id}$$

$b$ is the **base price** and $w_j$ the **weight** of one clue. With $y_i$ the real price, you want the numbers that make $\sum (y_i - \hat{y}_i)^2$ as small as it can be.

Put a column of ones before the clues and call the table $A$ ($n$ rows, $d + 1$ columns). Put $b$ and the weights in a list $\theta$, base price first, and the real prices in a list $y$. At the best $\theta$,

$$A^\top (y - A\theta) = 0$$

These are $d + 1$ equations with $d + 1$ unknowns. $A^\top$ is $A$ with rows and columns exchanged.

**Write `price_from_clues(X, y, X_new)`.** `X` has shape `(n, d)` with the clues, `y` shape `(n,)` with the prices, and `X_new` shape `(m, d)`: unsold crates. **Return two 1-D arrays:** `theta` of length `d + 1`, base price first, and the `m` guessed prices. The data always has exactly one best answer.
