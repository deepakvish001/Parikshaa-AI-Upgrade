**Count the frames that use an even number of copper rods, modulo `998244353`.** There are `n` atoms in a row, numbered `1` to `n`, and `m` rods. Each rod fits one pair of atoms whose numbers differ by at most `d`, and is **copper** or **silver**. Several rods may fit the same pair; they are different rods.

A **frame** is a choice of rods such that

- every atom can be reached from every other along the chosen rods, and
- there is no loop: removing any chosen rod splits the frame into two parts.

Zero is even. Two frames are different if some rod is in one and not the other.

Write `evenCopperFrames(n, d, rods)` (in Python and C: `even_copper_frames`) that returns this count.
