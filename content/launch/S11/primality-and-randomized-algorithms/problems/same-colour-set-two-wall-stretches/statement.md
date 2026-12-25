A mosaic border is a line of `n` tiles. Tile `i` has colour `colour[i]`. A tile layer compares two stretches of the border: tiles `l1` to `r1` and tiles `l2` to `r2`. Their lengths may differ, and they may overlap.

He calls the two stretches **alike** if **every colour that appears in one also appears in the other**. How often a colour appears does not matter.

**For every question, print the number of different colours if the two stretches are alike, and `-1` if they are not.**

Write the function `compareStretches(colour, queries)` (in Python and C: `compare_stretches`).
