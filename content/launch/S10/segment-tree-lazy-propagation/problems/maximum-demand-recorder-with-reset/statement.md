A town has `n` transformers in a row. Transformer `i` carries `load[i]` units now. Each one has a **recorder** that remembers the highest load it has seen. At the start a recorder shows the starting load.

`q` entries follow:

- `1 l r x`: the load of every transformer from `l` to `r` changes by `x` (`x` may be negative, and a load may become negative when rooftop solar feeds back).
- `2 l r x`: the load of every transformer from `l` to `r` becomes exactly `x`.
- `3 l r`: report the highest value shown by any recorder from `l` to `r`.
- `4 l r`: the meter reader resets the recorders from `l` to `r`. Each of them now shows the current load of its transformer and starts remembering again.

**Answer every entry of type 3.**

Write the function `peakRecorder(n, load, ops)` (in Python and C: `peak_recorder`) that returns the answers in order.
