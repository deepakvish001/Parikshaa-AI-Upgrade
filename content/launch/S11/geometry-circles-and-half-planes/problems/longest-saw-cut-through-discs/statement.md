A long board has `n` round discs. Disc `i` has its centre at height `y_i` above the lower edge and radius `r_i`. The discs are far apart along the board, so their places along it do not matter.

One straight cut is made along the whole board at height `t`, parallel to the lower edge. It goes `2·√(r_i² − (t − y_i)²)` units through disc `i` if `|t − y_i| < r_i`, and 0 units otherwise. Any real `t` is allowed.

**Find the largest total length that one cut can go through the discs.**

Write the function `bestCut(discs)` (in Python and C: `best_cut`) that returns this length.
