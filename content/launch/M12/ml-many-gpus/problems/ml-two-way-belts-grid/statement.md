Find how to split a load between two all-reduce routes over a grid of machines (**sheds**) so it finishes fastest.

Sheds stand in a grid of `a` rows and `b` columns. Row belts join the `b` sheds of a row, column belts the `a` sheds of a column; they can run at the same time. Every shed holds `V` crates (a gradient), and in the end every shed must hold the sum of all loads.

A group of `p` sheds with `z` crates each does two jobs; its belts carry `v` crates a second and need `h` seconds to start each move; adding a crate takes `add` seconds.

- **Join**: `p − 1` moves of `z / p` crates each, and every arriving crate is added. Each shed ends with `z / p` summed crates. Time: $(p-1)\left(h + \frac{z}{p}\left(\frac{1}{v} + \text{add}\right)\right)$.
- **Hand out**: the way back, `p − 1` moves of `z / p` crates without adding. Time: $(p-1)\left(h + \frac{z}{p} \cdot \frac{1}{v}\right)$.

There are two routes, each with three phases:

| phase | route R (rows first) | route C (columns first) |
|---|---|---|
| 1 | join in every row | join in every column |
| 2 | join, then hand out, in every column, with `1/b` of the crates | join, then hand out, in every row, with `1/a` of the crates |
| 3 | hand out in every row | hand out in every column |

A share `x` of the crates takes route R and `1 − x` route C at the same time. A phase starts only when **both** routes have ended the one before, so it lasts as long as the slower. In phases 1 and 3, `z` is the whole share of that route. A route with no crates (`x = 0` for R, `x = 1` for C) costs no time, not even starts.

**Write `split_the_load(a, b, sizes, row_speed, col_speed, row_start, col_start, add)`.** `sizes` is a 1-D float array of loads `V`; speeds are `v` and starts `h` of the two belt kinds. For every load return the share `x` from 0 to 1 with the smallest total time of the three phases, and that time. If several shares are equally fast (times differing by less than one part in $10^9$ are equal), return the **smallest** `x`. Do not change the inputs.
