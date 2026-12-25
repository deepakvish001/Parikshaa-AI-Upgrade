An airport has `n` junctions and `m` **one-way** taxiways. At junction `i` lie `crates[i]` luggage crates. A tug starts at junction `1`, drives along taxiways, and picks up the crates of every junction it reaches. A crate can be picked up only once, but junctions and taxiways can be used again.

A taxiway from `u` to `v` is a **point of no return** if from `v` there is no way to drive back to `u`. The control tower allows the tug to use **at most `k`** points of no return. The trip must end at a junction that has a runway.

**Find the largest number of crates the tug can have at the end of such a trip.** If no allowed trip ends at a runway, the answer is `-1`.

Write the function `mostCrates(n, k, crates, runways, edges)` (in Python and C: `most_crates`).
