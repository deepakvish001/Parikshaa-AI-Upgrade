**Find the total number of lit cells over all boxes with at most `n` cells.** A box of size `a × b × c` has `a · b · c` unit cells, with `a`, `b`, `c` whole numbers at least `1`.

A laser goes straight from one corner to the opposite corner. A cell is **lit** if the line passes through its inside; touching a face, edge or corner does not count.

There is one box of every size with at most `n` cells. Side order matters: `1 × 2 × 3` and `3 × 2 × 1` are different boxes. Each gets one shot.

Write `litCells(n)` (in Python and C: `lit_cells`) that returns this total.
