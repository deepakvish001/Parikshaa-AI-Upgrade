Find the non-zero entries of a sparse Jacobian using at most `limit` calls of `probe`.

$J$ has `m` gauges and `n` valves: $J_{rc}$ is how fast gauge $r$ moves when valve $c$ opens a little. Most entries are 0. The map gives the `p` places that may be non-zero; all others are surely 0.

A **trial** is a vector $v$ of `n` numbers, 1 for an opened valve and 0, for closed, and reads

$$\text{probe}(v) = J v$$

so gauge $r$ shows the sum of $J_{rc}$ over opened valves $c$. Only `limit` trials are allowed.

**Write `read_slopes(m, n, rows, cols, limit, probe)`.** `rows` and `cols` are integer arrays of length $p$: entry $i$ is at row `rows[i]`, column `cols[i]`, from 0. No place is listed twice; order is arbitrary. `probe(v)` takes a NumPy array of shape `(n,)` and returns one of shape `(m,)`.

**Return an array of the $p$ values, in list order.** A listed value may be 0.

`limit` is fair: a simple plan that goes once through the valves, 0 to $n - 1$, never changing an earlier decision, always manages. You need not find the fewest trials. One trial too many ends with `Too many trials`; a vector with other than 0 and 1 ends with `Bad trial`.
