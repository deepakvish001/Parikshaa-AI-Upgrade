The village of Rampur has `n` houses along the canal road. House `i` stands `x[i]` metres from the bridge, and `w[i]` people live there. Several houses can stand at the same position.

The panchayat will open a ration point at the position of one of the houses. On distribution day every person walks from their house to the ration point and back home; we count only the walk there. If the point is at position `p`, the **total walk** is

`w[1] · |x[1] − p| + w[2] · |x[2] − p| + ... + w[n] · |x[n] − p|`

**Choose `p` among the house positions so that the total walk is as small as possible. Print `p` and that total.** If several positions give the same smallest total, print the smallest of them.

There are up to `4 · 10^4` houses. Trying every house and adding up the walk for each one is too slow. The best point is the **weighted median**, and quickselect finds it without sorting:

- `weightedMedian(xs, ws)` (in Python and C: `weighted_median`): return the smallest position `p` such that the people living at positions `≤ p` are at least half of all people, that is `2 · cum ≥ W`, where `cum` is their count and `W` is the total number of people. Use quickselect with a **random** pivot position and a three-way split.
- `totalWalk(xs, ws, p)` (in Python and C: `total_walk`): return the total walk to `p`.

Watch the sizes: `W` can reach `4 · 10^9`, and the total walk can reach `2 · 10^18`. Use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` for the total in JavaScript).
