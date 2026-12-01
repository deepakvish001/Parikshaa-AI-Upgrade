It is sports day at Nilgiri Boys Hostel, and every house sends a long relay team. Coach Fernandes keeps his runners on a chain of slips, from the fastest to the slowest. There are `n` runners with numbers `1` to `n`. `h` is the fastest runner, and for every runner `i`, `next[i]` is the runner just slower than runner `i`, or `0` if runner `i` is the slowest.

The coach does not want two slow legs one after another. So the new running order is: **the fastest, then the slowest, then the second fastest, then the second slowest, and so on**, until every runner has a place. If we call the list `L1, L2, …, Ln` from fastest to slowest, the new order is `L1, Ln, L2, Ln−1, L3, …`.

For example, if the list is `1 2 3 4 5 6`, the new order is `1 6 2 5 3 4`. If the list is `5 2 7 1 6 3 4`, the new order is `5 4 2 3 7 6 1`.

You get several relay lists. **For each one, print the runner numbers in the new running order.**

Write a function `reorderLine(nxt, head)` (in Python and C: `reorder_line`) that relinks the list into the new order **in place**. The fastest runner stays first, so the head does not change. Do not build a new list and do not copy the runners into an array: change the links, with `O(1)` extra memory. You may build real nodes with pointers or references, or use the array `nxt` as the input gives it, where `0` plays the role of `nullptr` / `null`.

> **Note:** Lists can have up to `10^5` runners. Walking to the end of the list once for every runner is too slow.
