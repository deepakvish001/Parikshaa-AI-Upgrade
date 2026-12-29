Add up the terms of a recurrence on the days `f`, `f+g`, `f+2g`, and so on, `c` days in all.

On day `1` the bell strikes `x` times and on day `2` it strikes `y` times. From day `3` on, the strikes of a day are `p` times the strikes of the day before plus `q` times the strikes of two days before.

**Return the total strikes on those `c` days, modulo `1000000007`.** Other days are not counted.

Write the function `festivalTotal(x, y, p, q, f, g, c)` (in Python and C: `festival_total`).
