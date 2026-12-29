For each of `q` trips from airport `a` to airport `b`, **find the smallest tank size `T` that makes the trip possible.**

- There are `n` airports and `m` one-way legs, each with a length in km.
- A plane with tank size `T` can fly a leg of length at most `T`. It fills up again at every airport.
- In each trip, a tanker plane may also refuel it in the air **on one leg of its choice**. That one leg may then have any length.

If no chain of legs leads from `a` to `b`, the answer is `-1`.

Write `smallestTanks(n, legs, queries)` (in Python and C: `smallest_tanks`) that returns the answers in order.
