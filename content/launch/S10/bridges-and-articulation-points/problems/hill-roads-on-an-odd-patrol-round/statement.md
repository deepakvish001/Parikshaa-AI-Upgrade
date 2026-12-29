For every road, say whether it lies on at least one odd round.

- There are `n` villages and `m` two-way roads. Two villages may have more than one road.
- A **round** starts at a village, walks along roads, and returns **without repeating any road or any other village**. It may use just two roads, if they are two different roads between the same pair.
- A round is **odd** if it has an odd number of roads.

**For every road, say whether it lies on an odd round.**

Write the function `oddRoundRoads(n, roads)` (in Python and C: `odd_round_roads`). It returns a string of length `m`: character `i` is `1` if road `i` lies on an odd round, else `0`.
