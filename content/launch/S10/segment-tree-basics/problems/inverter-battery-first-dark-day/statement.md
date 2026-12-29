Under updates, find the first day from `l` on which the battery, starting with `c` units, ends below 0.

There are `n` days. On day `i` the charge changes by `d[i]` units, which may be negative. The battery has no upper limit.

There are `q` events, in order:

- `1 i x`: now `d[i] = x`.
- `2 l c`: the battery holds `c` units in the morning of day `l`, and days `l, l+1, ...` follow. **Print the first day at the end of which the charge is below 0**, or `-1` if that never happens up to day `n`.

A charge of exactly `0` is still fine. A question changes nothing.

Write the function `darkDays(change, events)` (in Python and C: `dark_days`) that returns the answers of the type 2 events.
