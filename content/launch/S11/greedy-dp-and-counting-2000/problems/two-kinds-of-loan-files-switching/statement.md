There are `n` home loan files and `m` vehicle loan files. A file needs `p` minutes and must be finished no later than minute `d`. Work starts at minute `0`, one file at a time, without stopping in the middle of a file.

Whenever the next file is of the **other** kind than the one before, `s` minutes are first spent changing over. The first file needs no change-over. Files may be taken in any order.

**Find the earliest minute at which all files can be finished with every file on time.** If no order does that, print `-1`.

Write the function `earliestClose(s, home, vehicle)` (in Python and C: `earliest_close`). Each file is a pair `(p, d)`.
