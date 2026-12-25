A village has `n` field junctions joined by `n - 1` farm tracks, so there is exactly one route between any two junctions. Each track has a length.

The wells are weak, so two pumps that run on the same night must be **at least `d` metres apart along the tracks**. A night's plan lists `k` junctions with a pump and gives its own `d`.

**For every night, find the largest number of listed pumps that can run together.** Only listed pumps can run; other junctions are just part of the routes. Nights do not affect each other.

Write the function `mostSpread(n, tracks, queries)` (in Python and C: `most_spread`) that returns one number per night.
