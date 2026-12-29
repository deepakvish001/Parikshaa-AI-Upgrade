Rooms form a tree of `n` nodes: room `1` is the entrance, and room `i > 1` opens off room `parent[i]`. Opening room `i` adds `value[i]` to the balance, which may be negative. **For every room `v`, find the largest total balance, and the smallest number of levels that reaches it.**

- From room `v` you open **whole levels** below it.
- With `k` levels, you open every room in the part under `v` that is fewer than `k` steps below `v`. So `k = 1` opens only `v`, and `k = 2` also opens all rooms that open off `v`.
- At least one level must be opened.

Write the function `openLevels(n, parent, value)` (in Python and C: `open_levels`) that gives these two numbers for rooms `1, 2, ..., n`.
