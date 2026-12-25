A shop records its electricity use: `a[i]` units on day `i`. It pays with coupons, and each coupon covers exactly `m` units. A **stretch** is a block of consecutive days `s, s+1, ..., e`. A stretch is **exact** if its total use can be paid with whole coupons and nothing is left, that is, the total is a multiple of `m`. A total of `0` is exact too.

You get `q` events, in order:

- `1 i x`: the meter record is corrected, now `a[i] = x`.
- `2 l r`: **print how many exact stretches lie inside days `l` to `r`** (so `l ≤ s ≤ e ≤ r`).

Stretches with different start or end days are different, even if their totals are equal. Write the function `couponStretches(m, units, events)` (in Python and C: `coupon_stretches`) that returns the answers of the type 2 events.
