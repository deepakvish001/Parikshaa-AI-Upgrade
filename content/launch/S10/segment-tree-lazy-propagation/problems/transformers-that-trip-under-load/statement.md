For every load addition, find how many transformers trip because of it.

`n` transformers stand in a row. Transformer `i` can carry at most `cap[i]`. All start working with load `0`. Then `q` things happen:

- `1 l r x`: `x` units are added to every **working** transformer from `l` to `r`. One whose load is now **more than** its capacity trips. A tripped one takes no more load.
- `2 i c`: transformer `i` (working or tripped) is replaced by a new one of capacity `c` with load `0`.

**For every event of type 1, print how many transformers trip because of it.**

Write the function `tripCounts(n, cap, ops)` (in Python and C: `trip_counts`) that returns these numbers in order.
