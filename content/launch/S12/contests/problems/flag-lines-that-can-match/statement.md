**Count the pieces of `s` (non-empty blocks of neighbouring flags) that can be changed into `t`.**

A line is a string of flags `a`, `b` or `c`. You may use these moves, as often as you like:

- remove two neighbouring flags of the same colour, and close the gap;
- insert two flags of the same colour, next to each other, anywhere;
- take any three neighbouring flags and reverse their order, so `abc` becomes `cba`.

Each piece is taken alone, as its own line. Pieces at different places are counted separately, even when they look the same.

Write the function `countMatching(s, t)` (in Python and C: `count_matching`) that returns this count.
