**Count the different mixed patterns of a strand given in blocks.** The strand is written as `m` blocks from left to right: block `i` is `c[i]` beads of colour `t[i]`, a lowercase letter. Neighbouring blocks have different colours. `a 2, b 1, a 3` means `aabaaa`.

A **pattern** is a non-empty string occurring as consecutive beads; it may start and end inside blocks. It is **mixed** if it has at least two colours. Equal strings count once, wherever they occur.

Write `twoColour(t, c)` (in Python and C: `two_colour`) that returns this count.
