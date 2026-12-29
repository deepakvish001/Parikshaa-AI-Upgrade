**Order all `2^k` cards so that the number of different changes in the line is as large as possible.** If several orders are best, print any one of them.

- The cards have the numbers `0` to `2^k - 1`, one for every on-off pattern of `k` lamps: bit `i` is `1` if lamp `i` is on.
- The **change** between two neighbour cards is the set of lamps that are on in exactly one of them. As a number it is the bitwise XOR of the two card numbers.
- The first card must be `a` and the last card must be `b`.

Write the function `cardOrder(k, a, b)` (in Python and C: `card_order`) that returns the line.
