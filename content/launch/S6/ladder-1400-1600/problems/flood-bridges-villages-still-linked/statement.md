**For each of `q` water levels, find how many places can still reach the town.** The town itself always counts.

- The town is place `1`. Villages `2` to `n` are joined to it by bridges, with exactly one way from the town to each.
- The bridge into place `i` starts at an earlier place `p[i]` and has height `h[i]`.
- At water level `w`, every bridge with height **at most** `w` is under water and cannot be used.

Write `linkedVillages(n, parent, height, levels)` (in Python and C: `linked_villages`) that returns one count for each level.
