**Write the function `takings(qty, price, rent)` that returns an array of shape `(m, n)`** with `result[i, j] = qty[i, j] * price[j] - rent[i]`.

`qty[i, j]` is how many of item `j` stall `i` sold. `qty` has shape `(m, n)`, `price` has shape `(n,)` and `rent` has shape `(m,)`, all of dtype `int32`. The rent is taken off **each cell** of its row.

The result must hold the exact values, so use `int64`: a product can be as large as `10^10`. Do not change the input arrays.
