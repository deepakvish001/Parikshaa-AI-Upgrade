A pottery class fires its pots in loads, because the kiln does not hold them all. A training loop does the same with its rows: it takes them in a mixed order and learns from one small load, a **batch**, at a time.

**Write `kiln_loads(x, y, order, size, keep_last)`.**

- `x` is a float array of shape `(n, d)`: one row for each pot. `y` has shape `(n,)`: the target of each row.
- `order` is an array with the row numbers `0` to `n - 1`, already mixed. Row `order[0]` comes first, then row `order[1]`, and so on.
- Each batch takes the next `size` rows of that order. At the end fewer than `size` rows may be left over. If `keep_last` is `True`, they make one last, shorter batch. If it is `False`, they are left out.

Return a list of pairs `(xb, yb)`, one for each batch, in order. `xb` has shape `(rows, d)` also when the batch has one row, and `yb` has shape `(rows,)`. The list may be empty. Do not change the inputs.

The program around your function reads the cases and prints a short summary of each batch.
