**Find the number of swaps and the prices in spots `1` to `n` after one pass.**

- `n` sellers stand in spots `1` to `n`. The spots **under** spot `i` are `2i` and `2i + 1`, if they are at most `n`.
- Visit once each spot that has a spot under it, from the largest such spot down to spot `1`.
- At a spot, take the seller under it with the lower price (on a tie, the one in spot `2i`).
- If that price is **strictly lower** than the price at this spot, the two swap.
- Do not follow the seller who moved down.

Write `oneRound(price)` (in Python and C: `one_round`) that changes the list and returns the number of swaps.
