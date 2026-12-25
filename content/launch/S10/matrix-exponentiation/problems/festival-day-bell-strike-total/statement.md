The tower bell of an old town strikes a number of times each day. On day `1` it strikes `x` times and on day `2` it strikes `y` times. From day `3` on, the strikes of a day are `p` times the strikes of the day before plus `q` times the strikes of two days before.

The town has a festival on day `f`, and then again after every `g` days. You care about the first `c` festivals: the days `f`, `f+g`, `f+2g`, and so on, `c` days in all.

**Find the total strikes on those `c` festival days, modulo `1000000007`.** Other days are not counted.

Write the function `festivalTotal(x, y, p, q, f, g, c)` (in Python and C: `festival_total`) that returns the total.
