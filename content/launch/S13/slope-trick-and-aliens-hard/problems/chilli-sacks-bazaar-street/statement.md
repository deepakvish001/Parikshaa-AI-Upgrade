**Find the smallest total cost so that every shop ends with an allowed number of sacks, or `-1`.** `n` shops stand in a row. Shop `i` has `stock[i]` sacks and by evening needs at least `low[i]` and at most `high[i]`.

Porters carry only between neighbours. One sack from shop `i` to `i+1` costs `right[i]`; from `i+1` to `i` costs `left[i]`. A sack may pass many shops, and a shop may hold any number during the day. No sack enters or leaves the street.

Write `cheapestMoves(n, stock, low, high, right, left)` (in Python and C: `cheapest_moves`) that returns this cost.
