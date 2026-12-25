Scouts hang small flags in a long line. Every flag is red, blue or green, written `a`, `b` or `c`. In the flag drill a scout may change a line with these moves, as often as he likes:

- take down two neighbouring flags of the same colour, and close the gap;
- put up two flags of the same colour, next to each other, anywhere;
- take any three neighbouring flags and turn their order around, so `abc` becomes `cba`.

The camp line is the string `s`. The leader shows a pattern line `t`.

**Count the pieces of `s` (blocks of neighbouring flags, not empty) that can be changed into `t`.** Each piece is taken alone, as its own line. Pieces at different places are counted separately, even when they look the same.

Write the function `countMatching(s, t)` (in Python and C: `count_matching`) that returns this count.
