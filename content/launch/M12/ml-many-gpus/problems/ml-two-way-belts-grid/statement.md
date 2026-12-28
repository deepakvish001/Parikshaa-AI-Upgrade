Sheds stand in a grid of `a` rows and `b` columns. The `b` sheds of a row are joined by row belts, the `a` sheds of a column by column belts. Every shed holds a load of `V` crates (a gradient), and in the end every shed must hold the sum of all loads. Row belts and column belts are different and can run at the same time.

A group of `p` sheds that starts with `z` crates in each shed can do two jobs. Its belts carry `v` crates a second and need `h` seconds to start each move; adding a crate takes `add` seconds.

- **Join**: `p − 1` moves of `z / p` crates each, and every crate that arrives is added. At the end each shed holds `z / p` summed crates. Time: $(p-1)\left(h + \frac{z}{p}\left(\frac{1}{v} + \text{add}\right)\right)$.
- **Hand out**: the way back, `p − 1` moves of `z / p` crates without adding. Time: $(p-1)\left(h + \frac{z}{p} \cdot \frac{1}{v}\right)$.

The load can take one of two routes. Each has three phases:

| phase | route R (rows first) | route C (columns first) |
|---|---|---|
| 1 | join in every row | join in every column |
| 2 | join, then hand out, in every column, with `1/b` of the crates | join, then hand out, in every row, with `1/a` of the crates |
| 3 | hand out in every row | hand out in every column |

The load is split: a share `x` of the crates takes route R and the share `1 − x` takes route C at the same time. A phase starts only when **both** routes have ended the phase before, so a phase lasts as long as the slower of the two. In phases 1 and 3, `z` is the whole share of that route. A route with no crates at all (`x = 0` for R, `x = 1` for C) does nothing and costs no time, not even the starts.

**Write `split_the_load(a, b, sizes, row_speed, col_speed, row_start, col_start, add)`.** `sizes` is a 1-D float array of loads `V`; the speeds are `v` and the starts are `h` of the two kinds of belts. For every load return the share `x` from 0 to 1 with the smallest total time of the three phases, and that time. If several shares are equally fast (times that differ by less than one part in $10^9$ count as equal), return the **smallest** `x`. Do not change the inputs.

The program around your function reads the cases and prints the results.
