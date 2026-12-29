**For every stop, print the riders of the k-th most crowded stop in its branch, or `-1` if the branch has fewer than `k` stops.**

- `n` stops are arranged as a tree. Stop `1` is the depot. Every other stop `i` is reached from one earlier stop `p` (`p < i`).
- The **branch** of a stop is that stop and every stop reached through it.
- Stop `i` has `r_i` daily riders.
- Equal rider counts are counted one by one: in the list `9, 9, 4` the 2nd value is `9`.

Write `kthCrowded(n, k, parent, r)` (in Python and C: `kth_crowded`) that returns the answers for stops `1..n`.
