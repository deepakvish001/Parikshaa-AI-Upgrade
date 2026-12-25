A cargo airline has `n` airports and `m` one-way legs, each with a length in km. A plane with tank size `T` can fly a leg whose length is at most `T`, and it fills up again at every airport. In each trip, a tanker plane may also refuel it in the air **on one leg of its choice**, and that one leg may then have any length.

For each of `q` trips from `a` to `b`, **find the smallest tank size `T` that makes the trip possible.** If no chain of legs leads from `a` to `b`, the answer is `-1`.

Write the function `smallestTanks(n, legs, queries)` (in Python and C: `smallest_tanks`) that returns the answers in order.
