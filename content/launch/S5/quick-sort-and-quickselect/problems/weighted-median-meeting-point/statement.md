`n` houses are on a road. House `i` is at `x[i]` metres and `w[i]` people live there; several houses can share a position. For a point at position `p` the **total walk** is

`w[1] · |x[1] − p| + w[2] · |x[2] − p| + ... + w[n] · |x[n] − p|`

**Choose `p` among the house positions so that the total walk is smallest. Print `p` and that total.** On a tie, print the smallest position.

With `4 · 10^4` houses, trying every house is too slow. The best point is the **weighted median**:

- `weightedMedian(xs, ws)` (in Python and C: `weighted_median`): return the smallest position `p` such that people at positions `≤ p` are at least half of all, that is `2 · cum ≥ W` (`cum` their count, `W` all people). Use quickselect with a **random** pivot and a three-way split.
- `totalWalk(xs, ws, p)` (in Python and C: `total_walk`): return the total walk to `p`.

`W` can reach `4 · 10^9` and the total `2 · 10^18`: use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` for the total in JavaScript).
