A software office logs one ticket number for every day: on day `i` the team worked on ticket `a[i]`. The same ticket can appear on many days.

For a report on days `l` to `r`, the manager writes the **different** ticket numbers of those days in increasing order. Two neighbours in this list belong to the same **batch** if their difference is at most `g`. Otherwise a new batch starts. The number `g` is the same for all reports.

**For each of the `q` reports, find the number of batches.**

Write the function `countBatches(n, a, g, queries)` (in Python and C: `count_batches`) that returns one answer per query, in the order given.
