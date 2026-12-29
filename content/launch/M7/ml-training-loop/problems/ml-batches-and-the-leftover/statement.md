Cut a dataset into mini-batches, following a given shuffled order.

**Write `kiln_loads(x, y, order, size, keep_last)`.**

- `x` is a float array of shape `(n, d)`, one row per sample. `y` has shape `(n,)`, the target of each row.
- `order` holds the row numbers `0` to `n - 1`, already mixed. Row `order[0]` comes first, then row `order[1]`, and so on.
- Each batch takes the next `size` rows of that order. Fewer than `size` rows may be left at the end. If `keep_last` is `True` they make one last, shorter batch; if `False` they are left out.

**Return** a list of pairs `(xb, yb)`, one per batch, in order. `xb` has shape `(rows, d)` even when the batch has one row, and `yb` has shape `(rows,)`. The list may be empty. Do not change the inputs.
