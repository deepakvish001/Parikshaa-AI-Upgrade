Find the smallest number of moves that turns the ring positions `s` into `t`, modulo `1000000007`.

- Three posts `A`, `B`, `C` stand in a circle, with `n` rings of different sizes; ring `1` is smallest, ring `n` largest.
- On each post a larger ring is always below a smaller one.
- One **move** puts the top ring of a post on the **next post of the circle**: `A` to `B`, `B` to `C`, or `C` to `A` only.
- A ring may never be put on a smaller ring.
- `s_i` is the post of ring `i` now; `t` says where it should be.

It is always possible.

Write the function `ringMoves(s, t)` (in Python and C: `ring_moves`). **Return the number of moves modulo `1000000007`.**
