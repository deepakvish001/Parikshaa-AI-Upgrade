A weather office has `n` new stations and `m` old ones. Each station is a row of `d` readings. For every new station $a$ and every old station $b$ the office wants one number that says how alike they are. Two rules are in use:

$$\text{poly}: \quad k(a, b) = (\gamma \, a \cdot b + c)^{p}$$

$$\text{rbf}: \quad k(a, b) = \exp(-\gamma \|a - b\|^2)$$

Here $a \cdot b$ is the dot product, $\|a - b\|^2$ is the sum of the squared differences of the readings, and $\gamma > 0$, $c \ge 0$ and the whole number $p$ are given.

**Write `likeness(A, B, kind, gamma, c, degree)`.** `A` is a float array of shape `(n, d)`, `B` one of shape `(m, d)`, `kind` is the word `poly` or `rbf`, and `degree` is $p$. Return the table of shape `(n, m)`: row `i`, column `j` compares `A[i]` with `B[j]`. With `rbf`, ignore `c` and `degree`. Do not change the inputs.

An `rbf` value is never above 1, and later steps of the office rely on it: **no** value of your `rbf` table may be above 1, not even by the smallest rounding error. The program counts such values.

The table can have 7.5 million values, so a Python loop over it is too slow, and an array of all `n × m × d` differences does not fit in the memory limit of 512 MB.
