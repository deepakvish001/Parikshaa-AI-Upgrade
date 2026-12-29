Sort `n` numbers with memory for only `m` at a time, and count the merge passes. The log is sorted like this:

1. Read it from the top in chunks of `m` lines (the last chunk may be shorter). Sort each chunk and save it as a **run**.
2. In one **merge pass**, split the runs, in their order, into groups of at most `f` runs and merge each group into one longer sorted run. A group of one run is kept as it is.
3. Repeat merge passes until only one run is left.

**Find the fewest merge passes needed, and the sorted log.** Sorting the chunks in step 1 is not a merge pass.

Write the function `externalSort(lines, m, f)` (in Python and C: `external_sort`) that gives the number of passes and the sorted lines.
