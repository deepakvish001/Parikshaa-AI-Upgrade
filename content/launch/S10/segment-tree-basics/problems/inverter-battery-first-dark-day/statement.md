A family plans `n` days of its inverter battery. On day `i` the charge changes by `d[i]` units: solar gain minus home use, so it may be negative. The battery is very large and has no upper limit.

You get `q` events, in order:

- `1 i x`: the plan changes, now `d[i] = x`.
- `2 l c`: the battery holds `c` units in the morning of day `l`. The days `l, l+1, ...` follow. **Print the first day at the end of which the charge is below 0.** If that never happens up to day `n`, print `-1`.

A charge of exactly `0` is still fine. A question changes nothing. Write the function `darkDays(change, events)` (in Python and C: `dark_days`) that returns the answers of the type 2 events.
