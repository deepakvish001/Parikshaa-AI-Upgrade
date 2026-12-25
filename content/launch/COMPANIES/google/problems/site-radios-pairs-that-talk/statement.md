A highway work site has `n` workers with hand radios along one straight road. Radio `i` stands at position `x[i]` metres and has reach `r[i]` metres. Several radios may stand at the same position, and the list is in no special order.

Two radios can **talk** if the distance `g = |x[i] − x[j]|` between them satisfies all of these:

- `g ≤ r[i]` and `g ≤ r[j]`: each one reaches the other;
- `g ≥ d`: radios closer than `d` metres jam each other.

**Count the pairs of radios that can talk.** Each pair is counted once.

Write the function `countPairs(n, d, x, r)` (in Python and C: `count_pairs`) that returns the number.
