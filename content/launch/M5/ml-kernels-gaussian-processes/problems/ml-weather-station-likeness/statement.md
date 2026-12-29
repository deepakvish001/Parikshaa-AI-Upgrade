Build the table of likeness between `n` new stations and `m` old ones, each a row of `d` readings, under one of two rules:

$$\text{poly}: \quad k(a, b) = (\gamma \, a \cdot b + c)^{p}$$

$$\text{rbf}: \quad k(a, b) = \exp(-\gamma \|a - b\|^2)$$

Here $a \cdot b$ is the dot product, $\|a - b\|^2$ the sum of squared differences, and $\gamma > 0$, $c \ge 0$ and the whole number $p$ are given.

**Write `likeness(A, B, kind, gamma, c, degree)`.** `A` is a float array of shape `(n, d)`, `B` one of shape `(m, d)`, `kind` is `poly` or `rbf`, and `degree` is $p$. **Return the `(n, m)` table**: row `i`, column `j` compares `A[i]` with `B[j]`. With `rbf`, ignore `c` and `degree`. Do not change the inputs.

**No** value of your `rbf` table may be above 1, not even by the smallest rounding error. The program counts such values.

The table can have 7.5 million values, so a Python loop is too slow, and an array of all `n × m × d` differences does not fit in the memory limit of 512 MB.
