A sari border is a word `s` of `n` knots; each letter is a thread colour.

The studio calls a part of the border an **echo** when it is made like this: a motif of `L ≥ 1` knots, then exactly `g` knots of any colours, then `L` knots again. The second group must be the motif woven again, **with at most one knot of a different colour**, compared position by position.

**Count the echoes.** Two echoes are different if they differ in their starting knot or in `L`.

Write the function `countEchoes(s, g)` (in Python and C: `count_echoes`) that returns the number.
