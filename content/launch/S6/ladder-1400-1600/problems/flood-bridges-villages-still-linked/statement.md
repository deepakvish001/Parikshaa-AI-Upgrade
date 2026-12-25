A town is place `1`. Villages `2` to `n` are joined to it by bridges, with exactly one way from the town to each village. The bridge into place `i` starts at an earlier place `p[i]` and has height `h[i]`.

When the river rises to level `w`, every bridge with height **at most** `w` goes under water and cannot be used.

**For each of `q` water levels, find how many places can still reach the town.** The town itself always counts.

Write the function `linkedVillages(n, parent, height, levels)` (in Python and C: `linked_villages`) that returns one count for each level.
