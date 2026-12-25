An archive's shelving is a tree of `n` racks. Rack `1` is at the gate, and rack `i > 1` hangs off rack `parent[i]`. Each rack holds one box of papers from the year mark `year[i]`.

The **walk** between two racks is the number of links on the path between them. A pair of boxes is **well placed** if the walk between them is **at least** the difference of their year marks: `walk(a, b) ≥ |year[a] - year[b]|`.

The **bay** of rack `v` is `v` together with every rack below it.

**For every rack `v`, count the unordered pairs of different boxes in its bay that are well placed.** The walk is always along the shelving, and it stays inside the bay.

Write the function `farEnoughPairs(n, parent, year)` (in Python and C: `far_enough_pairs`) that gives the counts for racks `1, 2, ..., n`.
