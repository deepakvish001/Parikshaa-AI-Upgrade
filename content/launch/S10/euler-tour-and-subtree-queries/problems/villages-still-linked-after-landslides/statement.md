For each day, count the villages that can still reach the town.

- `n` villages are joined by `n - 1` roads. Village `1` is the town. Every other village `v` has one road to its upper village `parent[v]`.
- A report lists `k` villages: for each listed `v`, the road from `v` to `parent[v]` is broken.
- There are `q` reports for `q` different days. Before each day all roads are repaired.

**For every day, find how many villages can still reach the town** (the town is counted).

Write the function `linkedCounts(n, parent, queries)` (in Python and C: `linked_counts`) that returns one number for every day.
