Under range changes, count how many records an inspector notes walking from `l` to `r`.

`n` transformers stand in a row, and transformer `i` has temperature `temp[i]`, which can be negative.

There are `q` events:

- `1 l r x`: the temperature of every transformer from `l` to `r` changes by `x` (`x` may be negative).
- `2 l r`: you walk from transformer `l` to `r` in order, writing down the first one, and after that only one that is **strictly hotter than every transformer passed** on this walk. **How many are written down?**

Each walk is new.

Write the function `notedCounts(n, temp, ops)` (in Python and C: `noted_counts`) that returns the count of every walk.
