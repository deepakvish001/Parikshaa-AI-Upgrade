`n` junctions form a tree rooted at junction `1`, the seed depot; every junction `i ≥ 2` has a track to junction `p_i < i`. Close some tracks so that the junctions fall into `k` connected plots that all **match**. **Find every `k` for which this can be done.** `k = 1` means no track is closed.

- The **gate** of a plot is its junction nearest the depot.
- Two plots match if their junctions can be paired one to one so that gate goes with gate, and two junctions are joined in one plot exactly when their partners are joined in the other.
- The order of branches and the junction numbers do not matter.

Write the function `plotCounts(n, parent)` (in Python and C: `plot_counts`) that returns the values of `k` in increasing order.
