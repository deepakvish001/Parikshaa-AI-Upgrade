Racks form a tree of `n` nodes: rack `1` is the root, and rack `i > 1` hangs off rack `parent[i]`. Each rack holds one box from year `year[i]`. **For every rack `v`, count the unordered pairs of different boxes in its bay that are well placed.**

- The **bay** of `v` is `v` together with every rack below it.
- The **walk** between two racks is the number of links on the path between them.
- A pair is **well placed** if `walk(a, b) ≥ |year[a] - year[b]|`.

Write the function `farEnoughPairs(n, parent, year)` (in Python and C: `far_enough_pairs`) that gives the counts for racks `1, 2, ..., n`.
