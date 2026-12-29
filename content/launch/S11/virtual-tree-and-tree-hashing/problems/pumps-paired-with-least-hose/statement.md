`n` junctions are joined by `n - 1` tracks into a tree, and each track has a length. Each morning `k` junctions have a pump, and `k` is even. Join the pumps in pairs: **every listed pump is in exactly one pair**, and each pair gets its own hose along the route between its two junctions. Two hoses on the same track each use its full length.

**For every morning, find the smallest total length of hose.** Mornings do not affect each other.

Write the function `leastHose(n, tracks, queries)` (in Python and C: `least_hose`) that returns one number per morning.
