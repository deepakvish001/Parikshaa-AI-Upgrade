Carpenter Meena has a very long board with `n` round discs of veneer glued on it. Disc `i` has its centre at height `y_i` above the lower edge of the board and radius `r_i`. The discs are far apart along the board, so their places along it do not matter.

She will set her saw at one height `t` and make one straight cut along the whole board, parallel to the lower edge. The cut goes `2·√(r_i² − (t − y_i)²)` units through disc `i` if `|t − y_i| < r_i`, and 0 units through it otherwise. Any real `t` is allowed.

**Find the largest total length that one cut can go through the discs.**

Write the function `bestCut(discs)` (in Python and C: `best_cut`) that returns this length.
