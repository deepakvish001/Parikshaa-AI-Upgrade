There are `n` branches, not connected at the start. Holding `j` says branch `hb[j]` has a copy of title `ht[j]`. Reader `i`, of `r`, is at branch `rb[i]` and wants title `rt[i]`. Then on each day `d = 1, 2, ..., m` a link joins branches `a[d]` and `b[d]` forever.

**For every reader, find the day on which they are served.** Use `0` if their own branch has the title at the start, and `-1` if they are never served.

- A reader is served on the first day on which some branch connected to their own branch (their own counts) has a copy of the title.
- Two branches are connected if you can go from one to the other over open links.
- A copy can serve any number of readers.
- There are `h` holdings.

Write the function `servedDays(n, hb, ht, rb, rt, a, b)` (in Python and C: `served_days`) that returns one number for each reader.
