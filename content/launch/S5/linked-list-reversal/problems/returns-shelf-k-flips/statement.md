A returns shelf of `n` books is a linked list. Cut it from the front into groups of `k` books. **Every full group is reversed**; if the last group has **fewer than `k` books, leave it as it is**. Groups keep their places. **For each shelf, print the book numbers in the new order.**

For example, `4 7 1 3 6 2 5` with `k = 3` becomes `1 7 4 2 6 3 5`.

Books are numbered `1` to `n`; `h` is the first, and `next[i]` is the book just after `i`, or `0` if `i` is last.

Write a function `reverseInGroups(nxt, head, k)` (in Python and C: `reverse_in_groups`) that changes the links and returns the new first book. Do not build a new list. You may build real nodes, or use `nxt` as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** Before you turn a group, make sure it has `k` books.
