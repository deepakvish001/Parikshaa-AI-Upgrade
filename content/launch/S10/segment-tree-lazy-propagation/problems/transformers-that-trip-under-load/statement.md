A feeder has `n` transformers in a row. Transformer `i` can carry a load of at most `cap[i]`. All of them start working with load `0`. Then `q` things happen:

- `1 l r x`: `x` units of load are added to every **working** transformer from `l` to `r`. A transformer whose load is now **more than** its capacity trips. A tripped transformer takes no more load.
- `2 i c`: transformer `i` (working or tripped) is taken out, and a new one of capacity `c` with load `0` is fitted.

**For every event of type 1, print how many transformers trip because of it.**

Write the function `tripCounts(n, cap, ops)` (in Python and C: `trip_counts`) that returns these numbers in order.
