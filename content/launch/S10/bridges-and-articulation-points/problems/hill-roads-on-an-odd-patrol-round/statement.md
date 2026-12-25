There are `n` villages and `m` two-way hill roads. Two villages may be joined by more than one road. Two guards patrol at night and take turns: after every road walked, the other guard leads.

A **round** starts at a village, walks along roads, and returns to that village **without repeating any road or any other village**. It may use just two roads, if they are two different roads between the same pair of villages. A round is **odd** if it has an odd number of roads, so the other guard leads when it ends.

**For every road, say whether it lies on at least one odd round.**

Write the function `oddRoundRoads(n, roads)` (in Python and C: `odd_round_roads`). It returns a string of length `m`: character `i` is `1` if road `i` lies on an odd round, else `0`.
