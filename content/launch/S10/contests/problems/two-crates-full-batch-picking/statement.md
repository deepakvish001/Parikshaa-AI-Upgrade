A dark store of a grocery app has `n` shelves. Shelf `i` has two crates with `a_i` and `b_i` packets. Asha and Bilal play a game while the night shift is slow. They take turns, and Asha starts.

In one turn a player picks a shelf on which **both crates still have packets**. Let `s` be the number of packets in the smaller crate. The player takes exactly `m · s` packets out of the other crate, where `1 ≤ m ≤ k` and the crate cannot go below zero. If the two crates are equal, the player empties one of them. A player who cannot make a move loses. Both play as well as possible.

A first move is the pair (shelf, `m`). It is **winning** if Asha still wins after making it.

**Count Asha's winning first moves, and give the one with the smallest shelf number.** If there are several on that shelf, take the smallest `m`.

Write the function `winningMoves(n, k, a, b)` (in Python and C: `winning_moves`).
