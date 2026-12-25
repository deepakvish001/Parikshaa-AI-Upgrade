The dance floor at the college function has `r` rows of `c` glass tiles. Under each tile is a lamp, on (`1`) or off (`0`). A spotlight stands on the tile in row `sr`, column `sc`, and moves **diagonally**.

Its direction `way` is two letters. The first says up (`N`, to smaller row numbers) or down (`S`). The second says left (`W`, to smaller column numbers) or right (`E`).

The spotlight makes exactly `t` moves. Before each move:

- if one more row in its direction would be outside the floor, it swaps `N` and `S`;
- if one more column in its direction would be outside the floor, it swaps `W` and `E`.

Then it moves one row and one column. **Every time it arrives on a tile, that tile's lamp switches** from off to on, or from on to off. The starting tile does not switch at the start.

**Find the number of lamps that are on after `t` moves, and the row and column of the spotlight.** Rows and columns are numbered from `1`.

Write the function `spotWalk(r, c, floor, sr, sc, way, t)` (in Python and C: `spot_walk`) that returns these three numbers.
