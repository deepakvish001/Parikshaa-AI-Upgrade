Count the numbers whose digit sum changes by exactly `T` when `D` is added.

- A meter shows a whole number of kilometres. It never wraps around: it grows as many digits as it needs and shows no leading zeros.
- Every safari is exactly `D` kilometres long.
- A safari starting at reading `x` is **special** if the digit sum of `x + D` minus the digit sum of `x` is exactly `T`. With `x = 8` and `D = 5` the change is `(1 + 3) - 8 = -4`.

You get `t` cases. In each, **count the integers `x` with `L ≤ x ≤ R` for which the safari is special.**

Write the function `countReadings(L, R, D, T)` (in Python and C: `count_readings`).
