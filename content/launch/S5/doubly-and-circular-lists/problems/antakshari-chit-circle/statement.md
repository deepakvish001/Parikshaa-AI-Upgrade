Print the order in which friends leave a circle when each round counts to a new number.

`n` friends, numbered `1` to `n`, sit in a circle. Each round, counting starts at the friend whose turn it is, who says "1", and goes right. The friend who says `k` **leaves**; the next round starts at the friend right after. Round 1 starts at friend `1`. The counts are `k_1, k_2, ..., k_n`, so after `n` rounds all have left.

**Print the friends in the order they leave.**

Counts can be `10^9`, but a circle of `r` repeats every `r` steps, and `m` places right is `r - m` places left. If you always walk the **shorter** way, the total walk is at most `2 · 10^6` steps.

Write `leaveOrder(n, chits)` (in Python and C: `leave_order`). Use a **circular doubly linked list** (arrays `nxt[p]`, `prv[p]`), walking both ways and removing in O(1).

> **Note:** If `k` is a multiple of the friends left plus 1 (for example `k = 1`), the starting friend leaves. If `k` is a multiple of the friends left, the one just before them leaves.
