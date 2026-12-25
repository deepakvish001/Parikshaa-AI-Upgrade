A hill district has `n` villages and `n - 1` roads. Village `1` is the district town. Every other village `v` has one road to its **upper village** `parent[v]`, and following these roads upward always ends at the town.

On a rainy day, landslides break some roads. A report for the day lists `k` villages: for each listed village `v`, the road from `v` to `parent[v]` is broken. There are `q` such reports, one for each of `q` different days. Before each day all roads are repaired.

**For every day, find how many villages can still reach the town** (the town itself is counted).

Write the function `linkedCounts(n, parent, queries)` (in Python and C: `linked_counts`) that returns one number for every day.
