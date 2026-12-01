Let us run activity selection by hand on the seminar hall's 8 requests, `[4,7] [1,3] [6,8] [10,13] [2,5] [8,10] [3,9] [7,11]`. The program first sorts them by end: `[1,3] [2,5] [4,7] [6,8] [3,9] [8,10] [7,11] [10,13]`. Then 1 pass decides each one.

| talk | start | lastEnd before | start >= lastEnd? | action | lastEnd after | taken |
|---|---|---|---|---|---|---|
| `[1,3]` | 1 | -1 | yes | take | 3 | 1 |
| `[2,5]` | 2 | 3 | no | skip | 3 | 1 |
| `[4,7]` | 4 | 3 | yes | take | 7 | 2 |
| `[6,8]` | 6 | 7 | no | skip | 7 | 2 |
| `[3,9]` | 3 | 7 | no | skip | 7 | 2 |
| `[8,10]` | 8 | 7 | yes | take | 10 | 3 |
| `[7,11]` | 7 | 10 | no | skip | 10 | 3 |
| `[10,13]` | 10 | 10 | yes | take | 13 | 4 |

Look at 3 things in the table.

- **The input order does not matter.** `[4,7]` came first in the input, but the sort puts `[1,3]` first because it ends first. The greedy only ever sees talks in end order.
- **`lastEnd` only grows**, and it is always the end of the last talk taken. A skipped talk never changes it. `[3,9]` is skipped although it starts early: it starts at 3, before the hall is free at 7.
- **Touching is allowed.** The last talk starts at 10, the same minute `[8,10]` ends, and `10 >= 10` takes it. With `>` instead of `>=`, the answer would be 3.

The dry-run program prints the sorted order, 1 line per talk and 1 line with the result. In the player, the bright cell is the talk being decided, ticked cells are taken and faded cells are skipped. Before you press play, cover the last 4 columns of the table and fill them in yourself.
