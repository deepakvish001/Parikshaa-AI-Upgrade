A gardener marks out rectangular plots on a square grid. Every plot is `n` steps wide. Their lengths are `1, 2, 3, ...` steps, and he makes them in this order.

In each plot he stretches a straight string from one corner to the opposite corner. He puts one flower pot at **every grid point the string passes through**, except the corner where the string starts. The far corner gets a pot too.

He has `q` separate orders. In order `j` he must use at least `s_j` pots, starting again from the plot of length `1`.

**For every order, find the smallest number of plots `K` such that plots of length `1` to `K` together hold at least `s_j` pots.**

Write the function `plotsNeeded(n, pots)` (in Python and C: `plots_needed`) that returns one `K` for each value of `pots`, in the same order.
