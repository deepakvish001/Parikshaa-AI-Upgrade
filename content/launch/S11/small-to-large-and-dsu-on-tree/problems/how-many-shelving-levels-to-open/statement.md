An archive arranges its stores as a tree of `n` rooms. Room `1` is the entrance, and room `i > 1` opens off room `parent[i]`. Opening room `i` changes the day's balance by `value[i]`: visitor fees minus running cost, so it may be negative.

A guide who starts at room `v` opens **whole levels** below it. With `k` levels, the guide opens every room in the part under `v` that is fewer than `k` steps below `v`. So `k = 1` opens only `v`, and `k = 2` also opens all rooms that open off `v`. At least one level must be opened.

**For every room `v`, find the largest total balance, and the smallest number of levels that reaches it.**

Write the function `openLevels(n, parent, value)` (in Python and C: `open_levels`) that gives these two numbers for rooms `1, 2, ..., n`.
