Farida makes toy houses. The floor of a house is a grid with `R` rows and `C` columns, fully covered by tiles. Each tile covers two cells that share a side. The floor is drawn with letters:

- a tile that lies in a row is `L` (left cell) and `R` (right cell);
- a tile that stands in a column is `U` (upper cell) and `D` (lower cell).

In one move Farida picks a 2 by 2 block of cells that is covered by exactly two tiles. She lifts both tiles and puts them back turned by a quarter: two lying tiles become two standing tiles, and two standing tiles become two lying tiles. The move costs `w[i][j]` rupees, where `(i, j)` is the upper left cell of the block.

You get the floor as it is now and the floor the customer wants.

**Find the smallest total cost to change the first floor into the second.** It can always be done.

Write the function `cheapestTurns(R, C, now, want, w)` (in Python and C: `cheapest_turns`) that returns this cost.
