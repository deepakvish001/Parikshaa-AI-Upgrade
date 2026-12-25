`n` bicycle shops stand on a ring road. Shop `i` has a balance `a[i]`, which may be negative. Its neighbours are shops `i-1` and `i+1`, and shops `n` and `1` are neighbours too.

The association has one strange rule. **While some shop has a negative balance**, one such shop is picked. Say its balance is `-v`. Its balance becomes `+v`, and **both** of its neighbours lose `v`. This is one move. So the sum of all balances never changes.

**How many moves are made until no balance is negative?** It can be shown that the number does not depend on which negative shop is picked each time. If the moves never end, the answer is `-1`.

The number of moves can be very large. Print it exactly.

Write the function `countMoves(n, a)` (in Python and C: `count_moves`).
