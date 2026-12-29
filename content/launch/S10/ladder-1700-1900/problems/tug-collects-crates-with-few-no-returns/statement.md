Find the most crates a tug can collect on a trip that uses at most `k` points of no return and ends at a runway.

There are `n` junctions and `m` **one-way** taxiways. Junction `i` holds `crates[i]` crates. The tug starts at junction `1`, drives along taxiways, and picks up the crates of every junction it reaches. A crate is picked up only once, but junctions and taxiways can be used again.

A taxiway from `u` to `v` is a **point of no return** if from `v` there is no way to drive back to `u`.

**Return the largest number of crates.** If no allowed trip ends at a runway, the answer is `-1`.

Write the function `mostCrates(n, k, crates, runways, edges)` (in Python and C: `most_crates`).
