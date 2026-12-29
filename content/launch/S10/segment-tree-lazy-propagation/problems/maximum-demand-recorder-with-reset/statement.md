Under range changes, report the highest value seen by the recorders in a range since their last reset.

`n` transformers stand in a row, and transformer `i` carries `load[i]`. Each has a **recorder** of the highest load it has seen; at the start it shows the starting load.

There are `q` entries:

- `1 l r x`: every load from `l` to `r` changes by `x` (`x` may be negative, and a load may become negative).
- `2 l r x`: every load from `l` to `r` becomes exactly `x`.
- `3 l r`: report the highest value shown by any recorder from `l` to `r`.
- `4 l r`: the recorders from `l` to `r` are reset. Each now shows its transformer's current load and starts remembering again.

**Answer every entry of type 3.**

Write the function `peakRecorder(n, load, ops)` (in Python and C: `peak_recorder`) that returns the answers in order.
