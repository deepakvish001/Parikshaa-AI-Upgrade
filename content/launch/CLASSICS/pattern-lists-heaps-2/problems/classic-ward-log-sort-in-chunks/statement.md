A hospital has a ward log of `n` lines. Each line is one number, the time stamp of an entry, and the lines are out of order. The old computer can hold only `m` lines at a time, so it sorts the log like this.

1. It reads the log from the top in chunks of `m` lines (the last chunk may be shorter). It sorts each chunk and saves it as a **run**.
2. In one **merge pass** it splits the runs, in their order, into groups of at most `f` runs and merges each group into one longer sorted run. A group of one run is kept as it is.
3. It repeats merge passes until only one run is left.

**Find the fewest merge passes needed, and the sorted log.** Sorting the chunks in step 1 is not a merge pass.

Write the function `externalSort(lines, m, f)` (in Python and C: `external_sort`) that gives the number of passes and the sorted lines.
