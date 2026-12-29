There is a slot for every year from `1` to `m`, and a slot can hold many coins. A year with **no coin** is a **gap**. At the start there are `n` coins. Then `q` events happen:

- `1 y`: a coin of year `y` arrives.
- `2 y`: one coin of year `y` is sent away (at least one is there).
- `3 x k`: find the `k`-th closest gap to year `x`.

Gaps are ordered by their distance `|y - x|`. Of two gaps at the same distance, the **smaller year comes first**. Year `x` itself has distance 0.

**For every event of type 3, find the year of the `k`-th gap in this order, or `-1` if there are fewer than `k` gaps at that moment.**

Write the function `closestGaps(m, years, events)` (in Python and C: `closest_gaps`) that returns the answers in order.
