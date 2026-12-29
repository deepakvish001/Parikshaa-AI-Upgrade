A batting order of `n` batters is a linked list. **Reverse the first `k` batters; the rest keep their places. For each order, print the jersey numbers in the new order.** For example, `3 6 1 5 4 2` with `k = 4` becomes `5 1 6 3 4 2`.

Batters have jersey numbers `1` to `n`. `h` is the opening batter, and `next[i]` comes after `i`, or `0` if `i` bats last.

Write a function `reverseFirstK(nxt, head, k)` (in Python and C: `reverse_first_k`) that **turns the arrows** of the first `k`, joins the old opener to the rest, and returns the new opener. Do not build a new list: change the links. You may use real nodes, or `nxt` as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** Turning an arrow destroys the only way to the rest. Save `next` of the current batter **before** you turn its arrow.
