In the boys' hostel common room, `n` friends play **antakshari**, numbered `1` to `n` and sitting in a circle in that order (after friend `n` comes friend `1` again). Each round, someone who is out reads a chit with a number `k` on it.

The count starts at the friend whose turn it is, who says "1"; the next friend on the right says "2", and so on around the circle. The friend who says `k` **leaves** the circle. The next round starts at the friend right after the one who left. Round 1 starts at friend `1`. The chits are `k_1, k_2, ..., k_n`, one per round, so after `n` rounds everyone has left; the last friend to leave is the winner.

**Print the friends in the order they leave.**

The numbers on the chits can be huge (up to `10^9`), but a circle of `r` friends repeats every `r` steps. And a seat that is `m` places ahead on the right is also `r - m` places behind on the left. The chits are chosen so that, if you always walk the **shorter** way, the total walk over all rounds is at most `2 · 10^6` steps.

Write a function `leaveOrder(n, chits)` (in Python and C: `leave_order`) that returns the order. Keep the circle as a **circular doubly linked list** (in arrays, `nxt[p]` and `prv[p]` for friend `p`), so you can walk both ways and remove a friend in O(1).

> **Note:** If `k` is a multiple of the friends left plus 1 (for example `k = 1`), the friend who starts the count leaves. If `k` is a multiple of the friends left, the friend just before him (on his left) leaves.
