There are `n` toy shops in a town. Shop `1` is the oldest, and every other shop `i` was opened by one older shop `p_i`. Two shops are **neighbours** when one of them opened the other.

Shop `i` has `have_i` marbles now and wants exactly `want_i` marbles. In one move you pick one shop `v` and do one of these:

- shop `v` **sends** 1 marble to each of its neighbours, or
- shop `v` **takes** 1 marble from each of its neighbours.

A shop may owe marbles on the way, so its count may go below zero for a while. Each move at shop `v` costs `cost_v` rupees, for a send and for a take.

**Find the smallest total cost after which every shop has exactly the marbles it wants.** If this can never happen, the answer is `-1`.

Write the function `cheapestMoves(n, p, have, want, cost)` (in Python and C: `cheapest_moves`) that returns the answer.
