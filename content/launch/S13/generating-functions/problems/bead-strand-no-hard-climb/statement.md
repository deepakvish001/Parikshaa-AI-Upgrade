A chemist strings glass beads on a wire. Beads come in `m` levels of hardness, from level `1` (softest) to level `m` (hardest). Level `i` comes in `c_i` different shades. There are plenty of beads of every level and shade.

A strand is a row of `n` beads, read from left to right. The wire breaks if somewhere on the strand there are `k` beads next to each other whose levels climb at every step, that is, each of them is on a **strictly higher** level than the bead just before it. Two beads of the same level never make a climb, even if their shades are different.

**Count the strands of exactly `n` beads that do not break, modulo `998244353`.** Two strands are different if at some place the beads have another level or another shade. A strand has a fixed left end, so do not turn it around.

Write the function `countStrands(n, k, shades)` (in Python and C: `count_strands`) that returns this number.
