Check a grocery order with as few calls as possible. An order is a list of item codes, and a code can appear more than once. `in_stock(code)` says whether the item is on the shelf; `is_loose(code)` says whether it is sold loose.

**Write two functions.**
`can_pack(order, in_stock)` returns `True` if the order has at least one item and every item is in stock. An empty order returns `False`.
`needs_bag(order, is_loose)` returns `True` if at least one item is loose.

Calls are costly. Go through the order from the start, call once for each position (a repeated code is asked again), and **stop as soon as the answer is known**. The program counts your calls and prints the counts.
