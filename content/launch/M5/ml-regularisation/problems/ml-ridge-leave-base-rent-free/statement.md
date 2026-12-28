A broker guesses the rent of a room as a **base rent** `b` plus a rate for each feature (size, floor, distance to the metro). With few rooms the rates can run wild, so large rates must pay a penalty. The base rent must not pay: every room has it, and it only says how costly the area is.

For $n$ rooms with feature rows $x_i$ and rents $y_i$, the numbers to find make this sum the smallest:

$$J(b, w) = \sum_{i=1}^{n} (y_i - b - x_i \cdot w)^2 + \lambda \sum_{j=1}^{d} w_j^2$$

Here $w$ holds the $d$ rates and $\lambda$ is the size of the penalty. The first part is a **sum**, not a mean, and $b$ is not in the second part.

**Write `rent_line(X, y, lam)`.** `X` is a float array of shape `(n, d)`, `y` has shape `(n,)` and `lam` is a positive number. Return `b` (one number) and `w` (shape `(d,)`). Because `lam` is positive there is exactly one best answer, even when there are fewer rooms than features. Do not change the inputs.

The program around your function reads the cases and prints the results.
