A school wants to explain exam marks with few causes. It planned its survey so well that the columns do not overlap at all: for every two different columns of $X$ the sum of products is 0. In words, the columns are **orthogonal**. Their lengths may differ.

The weights $w$ must make this cost the smallest:

$$C(w) = \frac{1}{2} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

Here $X$ has one row a student and one column a cause, and $y$ holds the marks. $\|v\|^2$ is the sum of the squares of $v$, and $\lambda$ is the price of one unit of weight. The price is on the **size** $|w_j|$, not on its square. That is why some weights of the best answer are exactly 0.

**Write `snap_weights(X, y, lam)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, both hold floats, and `lam` is 0 or more. No column of `X` is all zeros. Return the best `w`, an array of shape `(d,)`. A weight that should be 0 must be 0, not a small number. Do not change the inputs.

The program around your function reads the cases and prints the results.
