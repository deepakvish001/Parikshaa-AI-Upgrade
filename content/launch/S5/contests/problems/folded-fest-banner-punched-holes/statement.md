Holes are punched through a folded strip. Find where the `j`-th hole is after opening it.

A strip of equal squares is folded in half `k` times, each half exactly over the other. The folded pile is `w` squares long, numbered `1` to `w` from the left. Holes are punched through the whole pile at `m` different squares `p[1], ..., p[m]`. Then the strip is opened flat.

The opened strip has `w * 2^k` squares, numbered from `1`; the leftmost `w` are in the same order as the squares of the pile.

**For each of `q` numbers `j`, give the square of the `j`-th hole counted from the left of the opened strip.**

Write the function `holePositions` with `w`, `k`, the array `p` and the array `j`, returning one square number for each `j`.
