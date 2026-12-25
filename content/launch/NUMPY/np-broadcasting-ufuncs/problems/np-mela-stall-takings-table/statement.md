A village fair has `m` stalls, and every stall sells the same `n` items. `qty[i, j]` is how many of item `j` stall `i` sold. Item `j` costs `price[j]` rupees at every stall. Stall `i` also paid `rent[i]` rupees for its place, and this rent is taken off **each cell** of its row.

**Write the function `takings(qty, price, rent)` that returns an array of shape `(m, n)`** with `result[i, j] = qty[i, j] * price[j] - rent[i]`.

`qty` has shape `(m, n)`, `price` has shape `(n,)` and `rent` has shape `(m,)`. All three have dtype `int32`. The result must hold the exact values, so use `int64` for it: a product can be as large as `10^10`. Do not change the input arrays.
