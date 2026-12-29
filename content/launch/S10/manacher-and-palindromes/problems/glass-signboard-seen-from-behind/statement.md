Count the pieces of `s` that read exactly the same after being seen from behind a glass.

From behind, the order of the letters is reversed **and every letter is flipped like in a mirror**:

- `i`, `l`, `o`, `v`, `w`, `x` look the same after the flip.
- `b` turns into `d`, `d` into `b`, `p` into `q`, `q` into `p`.
- Every other letter turns into a shape that is not a letter at all.

A **piece** is a block of neighbouring letters. It is **two-faced** if it reads the same from inside as from outside.

**Return the number of two-faced pieces.** Pieces at different places are counted separately, even if their letters are the same.

Write the function `mirrorPieces(s)` (in Python and C: `mirror_pieces`).
