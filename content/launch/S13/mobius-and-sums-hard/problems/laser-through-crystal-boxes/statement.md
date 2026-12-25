A crystal lab in Pune grows boxes made of small unit cubes called **cells**. A box of size `a × b × c` has `a · b · c` cells, and `a`, `b`, `c` are whole numbers, at least `1`.

A laser is shot in a straight line from one corner of the box to the opposite corner. A cell is **lit** if the line passes through its inside. A cell that the line only touches at a face, an edge or a corner is not lit.

The lab has one box of every size with at most `n` cells. The order of the sides matters: `1 × 2 × 3` and `3 × 2 × 1` are two different boxes. Each box gets one laser shot.

**Find the total number of lit cells over all the boxes.**

Write the function `litCells(n)` (in Python and C: `lit_cells`) that returns this total.
