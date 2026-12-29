**Write `wrong_slips(cans, written)`.** `cans` is a `float64` array of shape `(f, k)`: litres of `k` cans for each of `f` farmers, at most two decimals. `written` is a `float64` array of shape `(f,)`: the total written on each slip. Return a `bool` array of shape `(f,)` that is `True` where the true total of the cans and the written total differ.

Computers add decimals with tiny errors, so **treat two totals as equal when they differ by less than `0.001` litres**. A real mistake is always at least `0.01` litres.

Do not change the inputs. The program prints the numbers of the wrong farmers.
