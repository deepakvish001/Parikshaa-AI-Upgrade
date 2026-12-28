Two machines in a power station hum at the same time. One recorder with two sensors stores `n` readings, one row each. Both sensors hear both machines, so the two columns are mixed. We want to undo the mixing in two stages.

**Stage 1: make the cloud round.** Subtract each column's mean from `X` to get $X_c$, and let

$$C = \frac{X_c^\top X_c}{n - 1}$$

Find the **symmetric** matrix $M$ with positive eigenvalues for which $M C M = I$, the identity matrix. Then $Z = X_c M$ has columns with variance 1 and covariance 0.

**Stage 2: turn it.** For $k = 0, 1, \dots, m-1$ take the angle $\theta = 90 k / m$ degrees. With the columns $z_1, z_2$ of $Z$,

$$a = \cos\theta \cdot z_1 + \sin\theta \cdot z_2$$

$$b = -\sin\theta \cdot z_1 + \cos\theta \cdot z_2$$

A mixture looks more like a bell curve than a single machine does. The distance of a column $y$ from a bell curve is measured by

$$g(y) = \frac{\text{mean}(y^4)}{\text{mean}(y^2)^2} - 3$$

which is 0 for a bell curve and may be positive or negative. The score of an angle is $|g(a)| + |g(b)|$.

**Write `separate_hums(X, m)`.** `X` has shape `(n, 2)`. Return `Z`, the angle in degrees with the largest score, and that largest score. If several angles score within `0.000000001` of the largest score, return the **smallest** of those angles. Do not change `X`.
