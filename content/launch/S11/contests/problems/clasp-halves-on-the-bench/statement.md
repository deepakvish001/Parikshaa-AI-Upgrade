`n` clasp halves lie in a row. **For each order, print the largest number of clasps that can be made from positions `l` to `r`.**

- A half is either a **hook** or an **eye**, and has a size. A hook of size `s` is written as `s`, and an eye of size `s` as `-s`.
- One hook and one eye of the **same size** make a clasp. A half can be used in only one clasp.
- Orders do not use up the halves: each order starts with the full row.

Write the function `claspCounts(n, half, q, orders)` (in Python and C: `clasp_counts`) that returns the `q` answers in order.
