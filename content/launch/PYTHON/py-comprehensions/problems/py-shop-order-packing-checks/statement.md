A grocery shop packs orders. An order is a list of item codes, and a code can appear more than once. To learn whether an item is on the shelf, a helper walks to the store room: that is the call `in_stock(code)`. To learn whether it is sold loose, the helper calls `is_loose(code)`.

**Write two functions.**
`can_pack(order, in_stock)` returns `True` if the order has at least one item and every item is in stock. An empty order returns `False`.
`needs_bag(order, is_loose)` returns `True` if at least one item is loose.

Walks are costly. Go through the order from the start, call once for each position (a repeated code is asked again), and **stop as soon as the answer is known**. The program counts your calls and prints the counts.
