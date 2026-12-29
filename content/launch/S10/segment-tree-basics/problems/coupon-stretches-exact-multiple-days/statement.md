Under updates, count the blocks of days inside `l..r` whose total use is a multiple of `m`.

`a[i]` is the use in units on day `i`. A **stretch** is a block of consecutive days `s, s+1, ..., e`. It is **exact** if its total is a multiple of `m`; a total of `0` is exact too.

There are `q` events, in order:

- `1 i x`: now `a[i] = x`.
- `2 l r`: **print how many exact stretches lie inside days `l` to `r`** (so `l ≤ s ≤ e ≤ r`).

Stretches with different start or end days are different, even if their totals are equal.

Write the function `couponStretches(m, units, events)` (in Python and C: `coupon_stretches`) that returns the answers of the type 2 events.
