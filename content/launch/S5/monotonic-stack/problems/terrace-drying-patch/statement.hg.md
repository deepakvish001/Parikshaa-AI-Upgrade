Terrace `n` rows aur `m` columns ke tiles ki grid hai, har tile **free** (`.`) ya **blocked** (`#`). Chaadar tile lines par bana **rectangle** honi chahiye jo **sirf free tiles** dhake.

**Aise sabse bade rectangle ka area tiles me print karo** (har tile blocked ho to `0`).

Is terrace me sabse badi chaadar 3 x 3 block dhakti hai: 9 tiles.

```text
..#..
.....
#...#
.....
```

`largestFreeRectangle(grid)` function likho (Python me: `largest_free_rectangle`; C me, ek row solve karne wala helper `largest_in_histogram`) jo area lautaaye. Row by row **column heights** banao aur har row ko **stack wale histogram** ki tarah solve karo: `4 · 10^5` tiles par rectangles ek ek karke try karna bahut slow hai.
