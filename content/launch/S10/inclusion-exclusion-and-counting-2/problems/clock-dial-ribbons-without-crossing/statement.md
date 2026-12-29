Count the ways to finish pairing pegs on a circle with chords that never cross.

A dial has `n` pegs around its edge, numbered `1` to `n` clockwise. In the end **every peg must hold exactly one ribbon end**, and **no two ribbons may cross**. A ribbon is straight and joins two different pegs.

`m` ribbons are already tied and cannot be moved. **Count the ways to tie the remaining ribbons,** modulo `1000000007`. Two ways are different if some pair of pegs is joined in one and not in the other.

Write the function `countTyings(n, ties)` (in Python and C: `count_tyings`), where `ties` lists the tied ribbons as pairs of pegs.
