A loan officer has `n` home loan files and `m` vehicle loan files. A file needs `p` minutes of work and must be finished no later than minute `d`. She starts at minute `0` and works on one file at a time, without stopping in the middle of a file.

Home and vehicle files need different software. Whenever the next file is of the **other** kind than the one before it, she first spends `s` minutes changing over. The first file needs no change-over. She may take the files in any order.

**Find the earliest minute at which all files can be finished with every file on time.** If no order does that, print `-1`.

Write the function `earliestClose(s, home, vehicle)` (in Python and C: `earliest_close`). Each file is a pair `(p, d)`.
