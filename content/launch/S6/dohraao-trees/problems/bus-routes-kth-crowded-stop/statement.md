A bus company has `n` stops arranged as a tree. Stop `1` is the depot. Every other stop `i` is reached from one earlier stop `p` (`p < i`). The **branch** of a stop is that stop and every stop reached through it.

Stop `i` has `r_i` daily riders. The company has `k` extra buses and wants to know, for each stop, the riders of the **k-th most crowded stop in its branch**. Equal rider counts are counted one by one: in the list `9, 9, 4` the 2nd value is `9`.

**For every stop, print that number, or `-1` if its branch has fewer than `k` stops.**

Write the function `kthCrowded(n, k, parent, r)` (in Python and C: `kth_crowded`) that returns the answers for stops `1..n`.
