The counting hall has an old vote board. Each digit place has seven light bars, named `a` to `g`, and a digit lights these bars:

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| bars | `abcdef` | `bc` | `abdeg` | `abcdg` | `bcfg` | `acdfg` | `acdefg` | `abc` | `abcdefg` | `abcdfg` |

The board shows the vote count without leading zeros: places to the left of the number stay dark. The count `0` itself shows one digit `0`. Every time one bar turns on or off, its relay clicks once.

The board shows `a`. Votes are added one at a time until it shows `b`. **Count all the clicks.**

Write the function `boardClicks(a, b)` (in Python and C: `board_clicks`).
