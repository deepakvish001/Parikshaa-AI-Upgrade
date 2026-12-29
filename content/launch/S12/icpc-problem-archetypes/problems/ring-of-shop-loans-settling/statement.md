**Count how many moves are made until no balance is negative. If the moves never end, the answer is `-1`.** The number can be very large; print it exactly.

- `n` shops stand on a ring. Shop `i` has a balance `a[i]`, which may be negative.
- Shop `i` has neighbours `i-1` and `i+1`, and shops `n` and `1` are neighbours too.
- **While some shop has a negative balance**, one such shop is picked. Say its balance is `-v`. Its balance becomes `+v`, and **both** of its neighbours lose `v`. This is one move.
- It can be shown that the number of moves does not depend on which negative shop is picked each time.

Write the function `countMoves(n, a)` (in Python and C: `count_moves`).
