In a village mandi, `n` mango sellers stand in spots `1` to `n`. The spots **under** spot `i` are `2i` and `2i + 1`, if they are at most `n`.

The supervisor visits, one time each, every spot that has a spot under it. He starts with the largest such spot and goes down to spot `1`. At a spot, he looks at the sellers under it and takes the one with the lower price (on a tie, the one in spot `2i`). If that price is **strictly lower** than the price at his spot, the two sellers swap. He does not follow the seller who moved down.

**Find the number of swaps and the prices in spots `1` to `n` at the end.**

Write the function `oneRound(price)` (in Python and C: `one_round`) that changes the list and returns the number of swaps.
