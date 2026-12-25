A joiner wants a panel of `n` rows and `m` columns of small squares. Every square starts **light**, and the target says which squares must end **dark**.

One **pass** of his router works like this: he picks any set of rows and any set of columns, and the router **flips** (light to dark, dark to light) every square whose row and column are both in the sets.

**Make the target with the fewest possible passes, and show the passes.** Any order and any shortest answer is accepted.

Write the function `routerPasses(panel)` (in Python and C: `router_passes`). It returns a list of passes, each a pair of strings: the chosen rows (length `n`) and the chosen columns (length `m`), with `1` for chosen.
