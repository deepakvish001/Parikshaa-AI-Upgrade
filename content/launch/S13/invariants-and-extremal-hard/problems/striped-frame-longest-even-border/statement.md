**For each of `q` ranges, find the largest even total length of a frame made from sticks in that range.** There are `n` sticks in a row, and stick `i` is `a_i` cm long.

A group of sticks can make a frame exactly when its longest stick is **strictly shorter** than all its other sticks together. So a frame has at least 3 sticks. Sticks are never cut, and any order is allowed. The total length must be **even**.

Query `j` allows only sticks from `l_j` to `r_j`, any of them. Queries do not change the row.

Write `evenFrames(a, queries)` (in Python and C: `even_frames`) that returns the `q` answers.
