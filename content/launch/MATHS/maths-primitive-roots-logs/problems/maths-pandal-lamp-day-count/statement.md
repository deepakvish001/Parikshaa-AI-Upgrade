A pandal in our colony has `m` lamps in a ring, numbered `0` to `m - 1`. Exactly one lamp glows each night. On night `0` it is lamp `1`. After that, if lamp `x` glows tonight, lamp `(x · a) mod m` glows the next night. So on night `n` the glowing lamp is `a^n mod m`. (`mod` is the remainder after division, and `a^0 = 1`.)

**For each case, count the nights `n` with `L ≤ n ≤ R` on which lamp `b` glows.**

Write the function `countNights(a, b, m, L, R)` (in Python and C: `count_nights`) that returns the count.
