Find the earliest hour by which all parcels can be delivered by jeeps.

- There are `n` parcels and `m` jeeps. Time starts at hour `0`.
- Jeep `j` is free from hour `a[j]`. It carries **one parcel at a time**, each taking exactly `s[j]` hours (round trip). So a jeep with `k` parcels finishes at hour `a[j] + k · s[j]` at the earliest.
- Bit `j - 1` of `p[i]` is `1` if jeep `j` can carry parcel `i`. A parcel is carried once.

**Find the smallest hour by which all parcels are delivered.** A parcel counts when its jeep has spent the full `s[j]` hours on it. If some parcel no jeep can carry, print `-1`.

Write the function `earliestHour(m, s, a, p)` (in Python and C: `earliest_hour`).
