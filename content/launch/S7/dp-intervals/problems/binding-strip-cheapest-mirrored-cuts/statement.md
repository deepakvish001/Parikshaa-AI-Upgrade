Cut a string into pieces that are all palindromes, at the smallest total cost of cuts.

The string `s` gives the colours of the squares of a long strip. **Every piece must be mirrored**: it reads the same from both ends.

You can cut only between two neighbouring squares. A cut after square `i` costs `c[i]`. The number of cuts does not matter, only their total cost.

**Return the smallest total cost of cuts that makes every piece mirrored.**

Write the function `cheapestCuts(s, c)` (in Python and C: `cheapest_cuts`) that returns it.
