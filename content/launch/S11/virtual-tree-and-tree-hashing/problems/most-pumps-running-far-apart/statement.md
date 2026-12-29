`n` junctions are joined by `n - 1` tracks into a tree, and each track has a length. A night's plan lists `k` junctions with a pump and gives its own `d`. Two pumps that run the same night must be **at least `d` metres apart along the tracks**.

**For every night, find the largest number of listed pumps that can run together.** Only listed pumps can run; other junctions are just part of the routes. Nights do not affect each other.

Write the function `mostSpread(n, tracks, queries)` (in Python and C: `most_spread`) that returns one number per night.
