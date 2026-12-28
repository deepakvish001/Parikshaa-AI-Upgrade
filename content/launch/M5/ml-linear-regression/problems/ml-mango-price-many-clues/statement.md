At a wholesale market the price of a mango crate depends on several clues at once: sweetness, average weight, days since picking. For $n$ sold crates you know the clues and the price. Crate $i$ has $d$ clues $x_{i1}, \ldots, x_{id}$, and the guess is

$$\hat{y}_i = b + w_1 x_{i1} + w_2 x_{i2} + \ldots + w_d x_{id}$$

$b$ is the **base price** and each $w_j$ is the **weight** of one clue. With $y_i$ as the real price of crate $i$, its miss is $y_i - \hat{y}_i$. You want the numbers that make the sum of squared misses $\sum (y_i - \hat{y}_i)^2$ as small as it can be.

There is a neat way to write this. Put a column of ones before the clues and call the table $A$. It has $n$ rows and $d + 1$ columns. Put $b$ and the weights in one list $\theta$, base price first, and the $n$ real prices in a list $y$. At the best $\theta$ the misses balance out against **every column** of $A$:

$$A^\top (y - A\theta) = 0$$

These are $d + 1$ equations with $d + 1$ unknowns. $A^\top$ is $A$ with rows and columns exchanged.

**Write `price_from_clues(X, y, X_new)`.** `X` has shape `(n, d)` and holds the clues, `y` has shape `(n,)` and holds the prices, and `X_new` has shape `(m, d)`: crates that are not sold yet. Return two 1-D arrays: `theta` of length `d + 1`, base price first, and the `m` guessed prices of the new crates. The data always has exactly one best answer.

The program around your function reads the cases and prints the results.
