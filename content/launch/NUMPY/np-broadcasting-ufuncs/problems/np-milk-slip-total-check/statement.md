At a village dairy each of `f` farmers pours `k` cans of milk in a week. The litres of a can have at most two decimals. The clerk writes the week's total on the farmer's slip by hand, also with at most two decimals. You must find the slips that are wrong.

**Write `wrong_slips(cans, written)`.** `cans` is a `float64` array of shape `(f, k)` and `written` is a `float64` array of shape `(f,)`. Return a `bool` array of shape `(f,)` that is `True` where the slip is wrong: the true total of the farmer's cans and the written total differ. Computers add decimals with tiny errors, so **treat two totals as equal when they differ by less than `0.001` litres**. A real mistake is always at least `0.01` litres.

Do not change the inputs. The program prints the numbers of the wrong farmers.
