On a street in Khari Baoli, `n` spice shops stand in a row. Shop `i` has `stock[i]` sacks of chilli now. By evening shop `i` must have at least `low[i]` and at most `high[i]` sacks.

Porters carry sacks only between neighbouring shops. Taking one sack from shop `i` to shop `i+1` costs `right[i]` rupees, and taking one sack from shop `i+1` to shop `i` costs `left[i]` rupees. A sack may be carried past many shops, and a shop may hold any number of sacks during the day. No sack enters or leaves the street.

**Find the smallest total cost to make every shop correct.** If it cannot be done, the answer is `-1`.

Write the function `cheapestMoves(n, stock, low, high, right, left)` (in Python and C: `cheapest_moves`) that returns this cost.
