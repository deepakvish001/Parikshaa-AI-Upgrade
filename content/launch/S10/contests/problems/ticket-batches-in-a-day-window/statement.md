For each range of days, count the groups of close ticket numbers.

- On day `i` the team worked on ticket `a[i]`. A ticket can appear on many days.
- For days `l` to `r`, write the **different** ticket numbers of those days in increasing order.
- Two neighbours in this list are in the same **batch** if their difference is at most `g`; otherwise a new batch starts. `g` is the same for all reports.

**For each of the `q` reports, find the number of batches.**

Write the function `countBatches(n, a, g, queries)` (in Python and C: `count_batches`) that returns one answer per query, in the order given.
