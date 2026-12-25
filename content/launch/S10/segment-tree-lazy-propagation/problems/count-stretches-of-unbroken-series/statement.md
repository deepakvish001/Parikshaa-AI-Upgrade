New electricity meters stand on a long shelf in the board's store. Meter `i` carries the series number `series[i]`. Several meters can have the same series number.

The store can send out any stretch of neighbouring meters as one lot. A lot is **complete** if the series numbers present in it have no gap: if the smallest is `x` and the largest is `y`, then every whole number from `x` to `y` appears in the lot at least once. Repeats are allowed, and the order does not matter.

**Count the stretches `l..r` that form a complete lot.** Two stretches are different if they start or end at different places, even if they hold the same numbers.

Write the function `countLots(n, series)` (in Python and C: `count_lots`) that returns the count.
