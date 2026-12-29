**Count the bead strands of exactly `n` beads with no `k` neighbouring beads of strictly climbing level, modulo `998244353`.** There are `m` hardness levels, `1` (softest) to `m` (hardest). Level `i` has `c_i` shades, with plenty of beads of each.

A strand is read from left to right. It breaks if somewhere `k` beads next to each other are each on a **strictly higher** level than the bead just before. Two beads of the same level never make a climb, even with different shades.

Two strands are different if at some place the level or the shade differs. The left end is fixed, so do not turn a strand around.

Write `countStrands(n, k, shades)` (in Python and C: `count_strands`) that returns this number.
