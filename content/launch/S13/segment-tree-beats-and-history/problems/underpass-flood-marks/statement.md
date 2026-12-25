A ring road in Chennai has `n` underpasses in a row. In the monsoon, water collects in them. On the wall of each underpass there is a painted **flood mark**, the highest level that the water has ever reached there.

When we start, the water in every underpass is at level `0`. The flood mark of underpass `i` is `d_i` cm above the water, where `d_i` is one digit from `0` to `9`.

There are `q` events, one after another:

- `1 l r v`: the water in every underpass from `l` to `r` changes by `v` cm. It rises if `v` is positive and falls if `v` is negative. The level may go below `0`.
- `2 l r`: a question about the underpasses `l` to `r`.

After each event of type 1, a painter checks all underpasses. Where the water is now **strictly higher** than the flood mark, he paints a new mark at the water level. One event gives at most one new mark in one underpass, even if the water rises a lot. If the water only reaches the old mark, nothing is painted.

**For each question, find how many new marks have been painted so far in the underpasses `l` to `r` together.** The marks that were there at the start do not count.

Write the function `floodMarks(gaps, events)` (in Python and C: `flood_marks`) that returns the answers in the order of the questions.
