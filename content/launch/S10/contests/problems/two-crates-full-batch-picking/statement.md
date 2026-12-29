Count the winning first moves in a two-player game on `n` shelves.

- Shelf `i` has two crates with `a_i` and `b_i` packets. Asha and Bilal take turns, and Asha starts.
- A turn picks a shelf on which **both crates still have packets**. Let `s` be the count of the smaller crate. The player takes exactly `m · s` packets from the other crate, where `1 ≤ m ≤ k` and the crate cannot go below zero.
- If the two crates are equal, the player empties one of them.
- A player who cannot move loses. Both play as well as possible.

A first move is the pair (shelf, `m`). It is **winning** if Asha still wins after it.

**Count Asha's winning first moves, and give the one with the smallest shelf number.** On that shelf take the smallest `m`.

Write the function `winningMoves(n, k, a, b)` (in Python and C: `winning_moves`).
