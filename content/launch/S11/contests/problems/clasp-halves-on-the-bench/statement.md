On Devji the goldsmith's bench lie `n` halves of necklace clasps in one long row. A half is either a **hook** or an **eye**, and it has a size. A hook of size `s` is written as `s`, and an eye of size `s` as `-s`.

One hook and one eye of the **same size** make a clasp. A half can be used in only one clasp.

For an order, Devji may take halves only from positions `l` to `r`. **For each order print the largest number of clasps he can make from that stretch.** Orders do not use up the halves: each order starts with the full bench.

Write the function `claspCounts(n, half, q, orders)` (in Python and C: `clasp_counts`) that returns the `q` answers in order.
