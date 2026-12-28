A hill town's water network has $n$ valves and $m$ gauges. The table we want is the **Jacobian** $J$: entry $J_{rc}$ tells how fast gauge $r$ moves when valve $c$ is opened a little.

Most entries are 0, because a gauge feels only the valves near it. From the map of the pipes the engineers know the $p$ places where an entry may be different from 0. All other places are surely 0.

A **trial** opens some of the valves together, all by the same tiny amount, and reads all gauges. It is described by a vector $v$ with $n$ numbers, 1 for an opened valve and 0 for a closed one, and the reading is

$$\text{probe}(v) = J v$$

So gauge $r$ shows the sum of $J_{rc}$ over the opened valves $c$. Trials cost water, and only `limit` of them are allowed.

**Write `read_slopes(m, n, rows, cols, limit, probe)`.** `rows` and `cols` are integer arrays of length $p$: the entry number $i$ is at row `rows[i]` and column `cols[i]`, both counted from 0. No place is listed twice, and the places come in any order. Call `probe(v)` with a NumPy array of shape `(n,)`; it returns an array of shape `(m,)`. Return an array of the $p$ values, in the order of the list. A listed value may turn out to be 0.

`limit` is chosen fairly: there is a simple plan that goes through the valves once, from valve 0 to valve $n - 1$, never changes an earlier decision, and always manages with it. You need not find the smallest possible number of trials.

One trial too many ends the program with `Too many trials`. A vector with anything but 0 and 1 ends it with `Bad trial`.
