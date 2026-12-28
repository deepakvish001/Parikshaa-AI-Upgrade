At a concert `n` microphones stand on the stage, some of them only a finger apart. Column $j$ of the table `A` holds the `m` samples of microphone $j$, and `y` holds the `m` samples of a very good recording. The studio wants the **mix**: the weights $x$ that make the sum of squares of $y - A x$ as small as possible.

The studio's old program starts by multiplying the table with itself, $A^\top A$, and gets the weights from that. When two microphones hear nearly the same, its weights are wrong from the fourth digit on, sometimes from the first. Yet the table itself still holds enough digits for a good answer.

**Write `best_mix(A, y)`.** `A` is an `(m, n)` float array with `m ≥ n`, `y` has `m` numbers. Return three things:

- `x`: the `n` weights of the best mix
- `fresh`: `n` numbers; `fresh[j]` is the length of the part of column $j$ that no mix of the columns **before** it can make. For the first column that is its own length. All of them are positive.
- `left`: the length of $y - A x$, one number

$$\text{length}(w) = \sqrt{w_1^2 + w_2^2 + \dots + w_m^2}$$

Every `fresh[j]` is at least $10^{-7}$ times the length of its column, so there is always exactly one best mix. A careful program that works from `A` itself stays far inside the tolerance in every test.

Ready NumPy functions that work from `A` itself, such as `np.linalg.lstsq`, are allowed and accurate enough. You learn more by building the steps yourself.
