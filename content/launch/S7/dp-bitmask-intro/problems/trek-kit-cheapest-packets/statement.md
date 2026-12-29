Buy packets that together hold all `k` kinds of gear at the smallest total price.

- The kinds are numbered `1` to `k`.
- A shop sells `m` packets. Each has a price and holds some of the kinds.
- A packet cannot be opened and can be bought at most once.
- Getting a kind twice does no harm.

**Return the smallest total price. If it cannot be done, the answer is `-1`.**

Write the function `cheapestKit(k, price, covers)` (in Python and C: `cheapest_kit`). Bit `j` of `covers[i]` is on if packet `i` holds kind `j + 1`.
