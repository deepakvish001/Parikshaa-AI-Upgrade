A city has `n` library branches. At the start no two branches are connected. There are `h` holdings: the `j`-th says that branch `hb[j]` has a copy of title `ht[j]`. There are `r` waiting readers: the `i`-th is registered at branch `rb[i]` and wants title `rt[i]`.

Then `m` courier links open, one on each day `1, 2, ..., m`. The link of day `d` joins branches `a[d]` and `b[d]` forever. Two branches are connected if you can go from one to the other over open links.

A reader is served on the first day on which some branch connected to their own branch (their own branch counts) has a copy of the title. A copy can serve any number of readers.

**For every reader, find the day on which they are served.** Use `0` if their own branch has the title at the start, and `-1` if they are never served.

Write the function `servedDays(n, hb, ht, rb, rt, a, b)` (in Python and C: `served_days`) that returns one number for each reader.
