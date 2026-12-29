Find the `k`-th smallest difference in strength between two porters of different gangs.

- There are `n` porters. Porter `i` can lift `a[i]` kg and is in gang `g[i]`.
- An allowed pair has two porters **from different gangs**. Its gap is `|a[i] − a[j]|`.
- List the gap of every allowed pair (each pair once, equal gaps repeated) and sort from small to large.

**Find the `k`-th number of this list.** If it has fewer than `k` numbers, the answer is `-1`.

Write the function `kthGap(n, k, a, g)` (in Python and C: `kth_gap`) that returns it.
