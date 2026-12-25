`n` transformers stand in a row along a feeder. Transformer `i` has temperature `temp[i]`, measured from a fixed mark, so it can be negative.

`q` events happen:

- `1 l r x`: the temperature of every transformer from `l` to `r` changes by `x` (`x` may be negative).
- `2 l r`: an inspector walks from transformer `l` to transformer `r`, in that order. He writes down the first one. After that he writes down a transformer only if it is **strictly hotter than every transformer he has passed** on this walk. **How many does he write down?**

Each walk is new: he forgets the walks before it.

Write the function `notedCounts(n, temp, ops)` (in Python and C: `noted_counts`) that returns the count of every walk.
