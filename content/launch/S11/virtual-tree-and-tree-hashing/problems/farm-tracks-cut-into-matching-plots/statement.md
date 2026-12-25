A cooperative farm has `n` junctions joined by tracks without any ring. Junction `1` is the seed depot, and every junction `i ≥ 2` has a track to junction `p_i < i`.

The cooperative wants to close some tracks so that the junctions fall into `k` connected plots that all **match**. The **gate** of a plot is its junction nearest the depot. Two plots match if their junctions can be paired one to one so that gate goes with gate, and two junctions are joined by a track in one plot exactly when their partners are joined in the other. The order of branches and the junction numbers do not matter.

**Find every `k` for which this can be done.** `k = 1` means no track is closed.

Write the function `plotCounts(n, parent)` (in Python and C: `plot_counts`) that returns the values of `k` in increasing order.
