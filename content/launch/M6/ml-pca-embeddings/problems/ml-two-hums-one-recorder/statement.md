Separate two machine hums mixed into two sensor columns: whiten, then find the best rotation angle.

**1. Whiten.** Subtract column means to get $X_c$, and let

$$C = \frac{X_c^\top X_c}{n - 1}$$

Find the **symmetric** matrix $M$ with positive eigenvalues with $M C M = I$, the identity. Then $Z = X_c M$ has variance 1 columns with covariance 0.

**2. Rotate.** For $k = 0, 1, \dots, m-1$ take $\theta = 90 k / m$ degrees; with columns $z_1, z_2$ of $Z$:

$$a = \cos\theta \cdot z_1 + \sin\theta \cdot z_2$$

$$b = -\sin\theta \cdot z_1 + \cos\theta \cdot z_2$$

The distance of column $y$ from a bell curve is

$$g(y) = \frac{\text{mean}(y^4)}{\text{mean}(y^2)^2} - 3$$

(0 for a bell curve). The score of an angle is $|g(a)| + |g(b)|$.

**Write `separate_hums(X, m)`.** `X` has shape `(n, 2)`. **Return `Z`, the angle in degrees with the largest score, and that score.** If several angles score within `0.000000001` of the largest, return the **smallest**. Do not change `X`.
