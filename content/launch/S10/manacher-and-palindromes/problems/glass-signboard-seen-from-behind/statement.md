Farida's shop has a signboard painted on clear glass: a row of lowercase letters `s`. A person inside the shop sees the row from behind, so the order of the letters is reversed **and every letter is flipped like in a mirror**.

In this paint style the flip works like this:

- `i`, `l`, `o`, `v`, `w`, `x` look the same after the flip.
- `b` turns into `d`, `d` into `b`, `p` into `q`, `q` into `p`.
- Every other letter turns into a shape that is not a letter at all.

A **piece** is a block of neighbouring letters. It is **two-faced** if it reads exactly the same from inside as from outside.

**Count the two-faced pieces of the signboard.** Pieces at different places are counted separately, even if their letters are the same.

Write the function `mirrorPieces(s)` (in Python and C: `mirror_pieces`) that returns the count.
