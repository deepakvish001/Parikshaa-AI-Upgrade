A post office at the road head has `n` parcels for hill villages and `m` jeeps. Time starts at hour `0`.

Jeep `j` is free from hour `a[j]`. Then it carries **one parcel at a time**, and each parcel takes it exactly `s[j]` hours (going up and coming back). So a jeep that carries `k` parcels finishes at hour `a[j] + k · s[j]` at the earliest.

Not every jeep can use every road. Parcel `i` has a number `p[i]`: bit `j - 1` of `p[i]` is `1` if jeep `j` can carry it. A parcel is carried once, by one of these jeeps.

**Find the smallest hour by which all parcels can be delivered.** A parcel counts as delivered when its jeep has spent the full `s[j]` hours on it. If some parcel cannot be carried by any jeep, print `-1`.

Write the function `earliestHour(m, s, a, p)` (in Python and C: `earliest_hour`).
