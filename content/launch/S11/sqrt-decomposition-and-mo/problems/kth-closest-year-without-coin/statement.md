A coin museum has a long wall with one slot for every year from `1` to `m`. A slot can hold many coins of its year. A year with **no coin** is a **gap**. At the start the museum owns `n` coins. Then `q` events happen, one after another:

- `1 y`: a coin of year `y` arrives.
- `2 y`: one coin of year `y` is sent away (at least one is there).
- `3 x k`: a visitor likes year `x` and asks for the `k`-th closest gap to it.

Gaps are ordered by their distance `|y - x|`. Of two gaps at the same distance, the **smaller year comes first**. Year `x` itself has distance 0.

**For every event of type 3, find the year of the `k`-th gap in this order, or `-1` if there are fewer than `k` gaps at that moment.**

Write the function `closestGaps(m, years, events)` (in Python and C: `closest_gaps`) that returns the answers in order.
