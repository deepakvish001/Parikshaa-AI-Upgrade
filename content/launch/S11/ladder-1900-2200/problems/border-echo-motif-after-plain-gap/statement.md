Given a word `s` of `n` letters and a gap length `g`, **count the echoes** in `s`. The word is a sari border: each letter is the thread colour of one knot.

A part of the border is an **echo** when it is made like this:

- a motif of `L ≥ 1` knots;
- then exactly `g` knots of any colours;
- then `L` knots again. This second group must be the motif again, **with at most one knot of a different colour**, compared position by position.

Two echoes are different if they differ in their starting knot or in `L`.

Write the function `countEchoes(s, g)` (in Python and C: `count_echoes`) that returns the number.
