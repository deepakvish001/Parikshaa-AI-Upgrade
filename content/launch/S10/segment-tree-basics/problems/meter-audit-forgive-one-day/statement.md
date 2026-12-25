A rooftop solar meter records a number `v[i]` for each of `n` days: the units sold minus the units bought, so it may be negative.

For a reward, an auditor looks at days `l` to `r`. The owner picks **one stretch of consecutive days** inside them. From that stretch the owner may also strike off **at most one day**, as a meter fault. At least one day must remain. The score is the sum of the days that remain.

You get `q` events, in order:

- `1 i x`: the record is corrected, now `v[i] = x`.
- `2 l r`: **print the largest score possible for days `l` to `r`.**

Write the function `bestStretch(v, events)` (in Python and C: `best_stretch`) that returns the answers of the type 2 events.
