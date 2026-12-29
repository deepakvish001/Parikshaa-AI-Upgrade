**Find the smallest total cost of moves after which every shop has exactly the marbles it wants, or `-1`.** There are `n` shops in a tree. Shop `1` is the root, and every other shop `i` has an older parent `p_i`. A parent and child are **neighbours**.

Shop `i` has `have_i` marbles and wants `want_i`. One move picks a shop `v` and either:

- `v` **sends** 1 marble to each neighbour, or
- `v` **takes** 1 marble from each neighbour.

A count may go below zero for a while. Each move at shop `v`, send or take, costs `cost_v` rupees.

Write `cheapestMoves(n, p, have, want, cost)` (in Python and C: `cheapest_moves`) that returns the answer.
