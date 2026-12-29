A panel has `n` rows and `m` columns of small squares, all **light** at the start, and the target says which squares must end **dark**. **Make the target with the fewest possible passes, and show the passes.**

In one **pass** you pick any set of rows and any set of columns, and every square whose row and column are both in the sets is **flipped** (light to dark, dark to light). Any order and any shortest answer is accepted.

Write the function `routerPasses(panel)` (in Python and C: `router_passes`). It returns a list of passes, each a pair of strings: the chosen rows (length `n`) and the chosen columns (length `m`), with `1` for chosen.
