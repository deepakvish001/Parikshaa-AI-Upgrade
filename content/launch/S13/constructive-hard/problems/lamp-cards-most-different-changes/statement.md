A puzzle box from Kochi has `k` lamps in a row. For every on-off pattern of the lamps there is one card, so there are `2^k` cards. The number of a card is its pattern read as a binary number: bit `i` is `1` if lamp `i` is on. So the cards have the numbers `0` to `2^k - 1`.

Meera puts all cards in one line. Between two neighbour cards some lamps change. This **change** is the set of lamps that are on in exactly one of the two cards. As a number it is the bitwise XOR of the two card numbers.

The first card must be `a` and the last card must be `b`.

**Order all `2^k` cards so that the number of different changes in the line is as large as possible.** If several orders are best, print any one of them.

Write the function `cardOrder(k, a, b)` (in Python and C: `card_order`) that returns the line.
