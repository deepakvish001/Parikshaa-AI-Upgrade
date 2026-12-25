A chemist grows very long bead strands. She does not write every bead in her notebook. She writes the strand as `m` blocks from left to right: block `i` is `c[i]` equal beads of colour `t[i]`, a lowercase letter. Neighbouring blocks always have different colours. So the blocks `a 2, b 1, a 3` mean the strand `aabaaa`.

A **pattern** is a non-empty string that occurs in the strand as consecutive beads. It may start and end in the middle of a block. A pattern is **mixed** if it has beads of at least two colours.

**Count the different mixed patterns of the strand.** Two patterns are the same if they are equal as strings of beads, no matter where they occur.

Write the function `twoColour(t, c)` (in Python and C: `two_colour`) that returns this count.
