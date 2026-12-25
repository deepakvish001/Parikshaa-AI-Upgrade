A joiner has `n` counting jigs. Jig `i` turns every tile on a board into `a[i]` tiles. He starts with one tile and uses a chosen group of jigs, each once, so the board ends with as many tiles as the **product** of their numbers. The tiles fit a square table top only when that product is a perfect square (`k · k` for a whole number `k`).

**Count the non-empty groups of jigs whose product is a perfect square, modulo 1000000007.** Two groups are different when they contain different jigs, even if the values are equal.

Write the function `squareSelections(a)` (in Python and C: `square_selections`).
