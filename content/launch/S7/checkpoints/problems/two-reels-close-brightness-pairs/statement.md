A projectionist has two old reels of the same film. Reel A is a list of `n` frame brightness values `a`, and reel B is a list of `m` values `b`.

He wants to pair frames of A with frames of B. A frame can be used in **at most one** pair, and pairs may not cross: if frame `i` of A is paired with frame `j` of B, a later frame of A can only pair with a later frame of B. Two frames may be paired only if their brightness differs by **at most `d`**.

A pair with difference `g` scores `d + 1 - g` points, so closer frames score more.

**Find the largest total score.**

Write the function `bestMatch(d, a, b)` (in Python and C: `best_match`) that returns this score.
