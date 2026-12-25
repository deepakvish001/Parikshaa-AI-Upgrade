A village has `n` field junctions joined by `n - 1` farm tracks, so there is exactly one route between any two junctions. Each track has a width.

The widest trailer that can go from one junction to another is as wide as the **narrowest track** on the route.

Each sharing group lists `k` junctions where its member farms stand. **For every group, add up the widest trailer over all unordered pairs of its farms.** Groups do not affect each other.

Write the function `widthSums(n, tracks, queries)` (in Python and C: `width_sums`) that returns one sum per group.
