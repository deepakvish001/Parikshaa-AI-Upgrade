Before spending the whole budget, a team trains several small models and looks at their losses. Loss often follows a **power law** in the size $N$ of the model:

$$\hat{y}(N) = a \cdot N^{-b}$$

Here $a$ is the factor and $b$ is the exponent. A positive $b$ means that bigger models have a smaller loss.

The same `n` sizes were trained with `m` different recipes. Row `i` of `losses` belongs to recipe `i`, and column `j` to `sizes[j]`. Some runs crashed: their loss is written as `0`, and they must be **left out** of that recipe's fit.

For each recipe, find the $a$ and $b$ that make the sum of squared errors **of the logarithms** smallest, over its runs that did not crash:

$$\sum_{j} \left( \log y_j - \log \hat{y}(N_j) \right)^2$$

**Write `reach_the_big_run(sizes, losses, big)`.** `sizes` is a 1-D float array of length `n` and `losses` a float array of shape `(m, n)`. Return three 1-D arrays of length `m`: the exponents $b$, the factors $a$, and the predicted losses $\hat{y}(big)$. Do not change the inputs.

The base of the logarithm does not matter: every base gives the same $a$ and $b$.
