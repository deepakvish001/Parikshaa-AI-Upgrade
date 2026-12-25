A tomato seller has `k` bins. Bin `i` holds `a[i]` kilos, and by evening he wants it to hold `b[i]` kilos.

He allows himself one kind of move: pick one bin, take **1 kilo from each of the other `k - 1` bins**, and put all of it into the picked bin. A move is possible only if every other bin still has at least 1 kilo.

**Find a shortest list of moves that changes `a` into `b`.** If it cannot be done, return only `-1`. If several shortest lists work, any one is accepted.

Write the function `refillMoves(k, a, b)` (in Python and C: `refill_moves`) that returns the picked bins in order.
