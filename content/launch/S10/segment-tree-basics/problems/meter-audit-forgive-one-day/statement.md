Under updates, find the largest sum of a block inside days `l` to `r` when one day may be struck off.

`v[i]` is the record of day `i`: units sold minus units bought, so it may be negative.

Pick **one stretch of consecutive days** inside `l..r`. From it you may also strike off **at most one day**. At least one day must remain. The score is the sum of the days that remain.

There are `q` events, in order:

- `1 i x`: now `v[i] = x`.
- `2 l r`: **print the largest score possible for days `l` to `r`.**

Write the function `bestStretch(v, events)` (in Python and C: `best_stretch`) that returns the answers of the type 2 events.
