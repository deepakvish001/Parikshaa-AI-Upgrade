A chemist builds a model of a crystal. The model has `n` atoms in a row, numbered `1` to `n`. She has `m` rods. Each rod fits only one pair of atoms, and it is made of **copper** or of **silver**. Rods are short: a rod joins two atoms whose numbers differ by at most `d`. Several rods may fit the same pair; they are still different rods.

A **frame** is a choice of rods such that

- one can get from every atom to every other atom along the chosen rods, and
- there is no loop: if any chosen rod is taken away, the frame falls into two parts.

**Count the frames that use an even number of copper rods, modulo `998244353`.** Zero is even. Two frames are different if some rod is in one of them and not in the other.

Write the function `evenCopperFrames(n, d, rods)` (in Python and C: `even_copper_frames`) that returns this count.
