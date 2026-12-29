Find the least squares weights accurately when some columns of `A` are almost equal.

Column $j$ of `A` holds the `m` samples of microphone $j$, and `y` the `m` samples of a good recording. The **mix** is the weights $x$ that make the sum of squares of $y - A x$ smallest.

Working through $A^\top A$ loses digits when two columns are nearly equal: the weights are wrong from the fourth digit on, or the first. `A` itself still holds enough digits.

**Write `best_mix(A, y)`.** `A` is an `(m, n)` float array with `m ≥ n`, `y` has `m` numbers.

**Return three things:**

- `x`: the `n` weights of the best mix;
- `fresh`: `n` numbers; `fresh[j]` is the length of the part of column $j$ that no mix of the columns **before** it can make (for the first column, its own length); all are positive;
- `left`: the length of $y - A x$, one number.

$$\text{length}(w) = \sqrt{w_1^2 + w_2^2 + \dots + w_m^2}$$

Every `fresh[j]` is at least $10^{-7}$ times its column's length, so there is exactly one best mix. A careful program that works from `A` itself is well within tolerance. NumPy functions that do so, such as `np.linalg.lstsq`, are allowed; you learn more by building the steps.
