Count the stretches whose series numbers have no gap between the smallest and the largest.

`n` meters stand on a shelf, and meter `i` has series number `series[i]`. Several meters can have the same number.

A stretch of neighbouring meters is **complete** if, with `x` its smallest and `y` its largest number, every whole number from `x` to `y` appears in it at least once. Repeats are allowed, and order does not matter.

**Return the number of stretches `l..r` that are complete.** Two stretches are different if they start or end at different places, even if they hold the same numbers.

Write the function `countLots(n, series)` (in Python and C: `count_lots`).
