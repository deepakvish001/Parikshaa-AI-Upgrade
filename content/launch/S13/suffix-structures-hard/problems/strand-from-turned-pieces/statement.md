**Count the pairs `(l, r)`, `1 ≤ l ≤ r ≤ m`, for which `t[l..r]` has cost exactly `k`.** `m` is the length of `t`.

A **piece** is any run of consecutive beads of the master strand `s`. Pieces are unlimited, and each may be turned round so it reads backwards.

The **cost** of a part of `t` is the fewest pieces that, glued end to end, give exactly it. A part that cannot be built has no cost.

Write `exactPieces(s, t, k)` (in Python and C: `exact_pieces`) that returns this count.
