Pick three separate blocks of `k` neighbouring plots with the largest total money. There are `n` plots in one straight line, and plot `i` is expected to bring `a[i]` rupees. Each of three families takes **exactly `k` plots that are next to each other**. No plot goes to two families.

**Choose the three blocks so that the total expected money is as large as possible, and report the first plot of each block** in increasing order. Plots are numbered from `1`.

If several choices give the same largest total, take the lexicographically smallest list of three starting plots: compare the first start, then the second, then the third.

Write the function `bestBlocks(a, k)` (in Python and C: `best_blocks`) that returns the three starts.
