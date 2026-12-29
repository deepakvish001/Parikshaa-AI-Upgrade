**Find the smallest total cost to change one domino tiling of an `R` × `C` grid into another.** Each tile covers two side-sharing cells:

- a tile lying in a row is `L` (left cell) and `R` (right cell);
- a tile standing in a column is `U` (upper cell) and `D` (lower cell).

One move picks a 2 by 2 block covered by exactly two tiles, lifts both, and puts them back turned by a quarter: two lying tiles become two standing tiles, or the reverse. It costs `w[i][j]` rupees, where `(i, j)` is the upper left cell of the block.

You get the floor now and the wanted floor. It can always be done.

Write `cheapestTurns(R, C, now, want, w)` (in Python and C: `cheapest_turns`) that returns this cost.
