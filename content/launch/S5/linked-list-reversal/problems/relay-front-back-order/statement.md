`n` runners are a linked list `L1, L2, …, Ln`, fastest to slowest. **Reorder it as `L1, Ln, L2, Ln−1, L3, …`** (fastest, slowest, second fastest, second slowest, and so on). **For each list, print the runner numbers in the new order.**

For example, `1 2 3 4 5 6` becomes `1 6 2 5 3 4`, and `5 2 7 1 6 3 4` becomes `5 4 2 3 7 6 1`.

Runners are numbered `1` to `n`; `h` is the fastest, and `next[i]` is the runner just slower than `i`, or `0` if `i` is the slowest.

Write a function `reorderLine(nxt, head)` (in Python and C: `reorder_line`) that relinks the list **in place**. The head does not change. Do not build a new list or copy into an array: change the links, with `O(1)` extra memory. You may build real nodes, or use `nxt` as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** Lists can have up to `10^5` runners. Walking to the end once for every runner is too slow.
