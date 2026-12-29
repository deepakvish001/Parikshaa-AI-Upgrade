Pair frames of reel A with frames of reel B without crossing, for the largest total score.

- Reel A has `n` brightness values `a`, reel B has `m` values `b`.
- A frame can be in **at most one** pair.
- Pairs may not cross: if frame `i` of A is paired with frame `j` of B, a later frame of A can only pair with a later frame of B.
- Two frames may be paired only if their brightness differs by **at most `d`**.
- A pair with difference `g` scores `d + 1 - g` points.

**Return the largest total score.**

Write the function `bestMatch(d, a, b)` (in Python and C: `best_match`) that returns this score.
