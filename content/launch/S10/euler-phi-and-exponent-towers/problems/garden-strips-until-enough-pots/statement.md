Find how many plots are needed to use at least `s` flower pots.

- Rectangular plots are marked on a square grid. Every plot is `n` steps wide. Their lengths are `1, 2, 3, ...`, made in this order.
- A straight string is stretched from one corner of a plot to the opposite corner.
- One pot is put at **every grid point the string passes through**, except the starting corner. The far corner gets a pot too.

There are `q` separate orders. Order `j` needs at least `s_j` pots, starting again from length `1`.

**For every order, find the smallest `K` such that plots of length `1` to `K` together hold at least `s_j` pots.**

Write the function `plotsNeeded(n, pots)` (in Python and C: `plots_needed`) that returns one `K` for each value of `pots`, in the same order.
