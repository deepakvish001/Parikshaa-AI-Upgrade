Before a trek, Meera's club wants `k` kinds of gear, numbered `1` to `k`. A shop sells `m` packets. Each packet has a price and holds some of these kinds. A packet cannot be opened and can be bought at most once. Getting a kind twice does no harm.

**Find the smallest total price of packets that together hold all `k` kinds.** If it cannot be done, the answer is `-1`.

Write the function `cheapestKit(k, price, covers)` (in Python and C: `cheapest_kit`). Bit `j` of `covers[i]` is on if packet `i` holds kind `j + 1`.
