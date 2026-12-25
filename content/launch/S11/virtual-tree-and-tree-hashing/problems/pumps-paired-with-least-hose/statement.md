A village has `n` field junctions joined by `n - 1` farm tracks, so there is exactly one route between any two junctions. Each track has a length.

Every morning some junctions have a pump that must work. The number of listed pumps `k` is even. The farmers join the pumps in pairs: **every listed pump is in exactly one pair**, and each pair gets its own hose laid along the route between its two junctions. Two hoses may run along the same track, and then each of them uses the full length of that track.

**For every morning, find the smallest total length of hose.** Mornings do not affect each other.

Write the function `leastHose(n, tracks, queries)` (in Python and C: `least_hose`) that returns one number per morning.
