A safari jeep has a distance meter that shows a whole number of kilometres. The meter never wraps around: it grows as many digits as it needs, and it shows no leading zeros. Every safari is exactly `D` kilometres long.

A safari that starts when the meter shows `x` is **special** if the sum of the digits of `x + D` minus the sum of the digits of `x` is exactly `T`. For example, with `x = 8` and `D = 5` the change is `(1 + 3) - 8 = -4`.

You get `t` cases. In each, **count the integers `x` with `L ≤ x ≤ R` for which the safari is special.**

Write the function `countReadings(L, R, D, T)` (in Python and C: `count_readings`) that returns the count.
