A floor has `r` rows of `c` tiles, each with a lamp on (`1`) or off (`0`). A spotlight starts on row `sr`, column `sc` and moves **diagonally** for exactly `t` moves. **Find the number of lamps that are on after `t` moves, and the row and column of the spotlight.** Rows and columns are numbered from `1`.

Its direction `way` is two letters: up (`N`, smaller row numbers) or down (`S`), then left (`W`, smaller column numbers) or right (`E`). Before each move:

- if one more row in its direction would be outside the floor, swap `N` and `S`;
- if one more column in its direction would be outside the floor, swap `W` and `E`.

Then it moves one row and one column. **Every time it arrives on a tile, that lamp switches.** The starting tile does not switch at the start.

Write the function `spotWalk(r, c, floor, sr, sc, way, t)` (in Python and C: `spot_walk`) that returns these three numbers.
