`n` junctions are joined by `n - 1` tracks into a tree, and each track has a width. The widest trailer between two junctions is as wide as the **narrowest track** on the route. Each sharing group lists `k` junctions where its farms stand.

**For every group, add up the widest trailer over all unordered pairs of its farms.** Groups do not affect each other.

Write the function `widthSums(n, tracks, queries)` (in Python and C: `width_sums`) that returns one sum per group.
