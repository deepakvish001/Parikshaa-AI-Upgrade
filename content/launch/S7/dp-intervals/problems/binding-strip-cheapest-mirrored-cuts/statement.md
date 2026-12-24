A bookbinder has a long printed strip. The colours of its squares are given by the string `s`. He cuts the strip into pieces to use them as book borders. **Every piece must be mirrored**: it reads the same from both ends.

He can cut only between two neighbouring squares. The paper is not the same everywhere, so a cut after square `i` costs `c[i]`.

**Find the smallest total cost of cuts that makes every piece mirrored.** The number of cuts does not matter, only their total cost.

Write the function `cheapestCuts(s, c)` (in Python and C: `cheapest_cuts`) that returns it.
