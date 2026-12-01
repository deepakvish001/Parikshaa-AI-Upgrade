The Sunrise Colony gully cricket team writes its batting order as a chain on the back of the scorebook. There are `n` batters, and each wears a jersey number from `1` to `n`. `h` is the jersey number of the opening batter, and for every batter `i`, `next[i]` is the batter who comes in after batter `i`, or `0` if batter `i` bats last.

Before the match the captain, Ishaan, looks at the pitch and decides that the first `k` batters should come in the **opposite order**. The batters after the first `k` keep their places.

For example, if the order is `3 6 1 5 4 2` and `k = 4`, the new order is `5 1 6 3 4 2`.

You get several batting orders. **For each one, print the jersey numbers in the new order.**

Write a function `reverseFirstK(nxt, head, k)` (in Python and C: `reverse_first_k`) that **turns the arrows** of the first `k` batters around, joins the old opening batter to the rest of the order, and returns the new opening batter. Do not build a new list: change the links. You may use real nodes with pointers or references, or the array `nxt` as the input gives it, where `0` plays the role of `nullptr` / `null`.

> **Note:** Turning an arrow around destroys the only way to reach the rest of the chain. Save `next` of the current batter **before** you turn its arrow.
