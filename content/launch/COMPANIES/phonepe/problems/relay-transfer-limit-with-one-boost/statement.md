There are `n` relay banks numbered `1` to `n` and `m` one-way links. Link `i` sends money from bank `from[i]` to bank `to[i]`, and can carry at most `limit[i]` rupees in one transfer.

You want to send one transfer from bank `1` to bank `n`. It cannot be split, so **every link on its route must carry the whole amount**. The route may use **at most `k` links**. You also hold one **boost voucher**: you may raise the limit of **one link of your route** by `b` rupees, or not use it at all.

**Find the largest amount you can send, and the fewest links of a route that can send that amount.** If no route of at most `k` links leads from bank `1` to bank `n`, the answer is `-1`.

Write the function `largestTransfer(n, k, b, from, to, limit)` (in Python and C: `largest_transfer`) that returns the amount and the number of links.
