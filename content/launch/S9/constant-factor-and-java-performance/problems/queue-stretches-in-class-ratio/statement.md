`n` people stand in a line at a booking counter. The string `queue` gives their class from front to back: `S` (sleeper), `A` (AC) or `G` (general). The quota is three whole numbers `p`, `q` and `r`.

A **stretch** is a group of one or more people who stand next to each other. It is **fair** if its numbers of `S`, `A` and `G` people are in the ratio `p : q : r`. That means they are `t·p`, `t·q` and `t·r` for some number `t > 0`. The number `t` need not be whole: with the quota `2 : 4 : 6`, one `S`, two `A` and three `G` are fair.

**Count the fair stretches.** Stretches at different places are different, even if their letters are the same.

Write the function `quotaStretches(n, p, q, r, queue)` (in Python and C: `quota_stretches`) that returns the count.
