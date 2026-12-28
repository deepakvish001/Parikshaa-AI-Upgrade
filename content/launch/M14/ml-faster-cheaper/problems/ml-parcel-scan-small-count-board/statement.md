Phones of a parcel company scan millions of shop numbers. One counter for every shop is too much memory, so a phone keeps a small board of `r` rows and `w` columns, all 0 at the start. In row `j`, shop `x` always uses the column

$$h_j(x) = \big((a_j \cdot x + b_j) \bmod p\big) \bmod w$$

Different shops may share a cell. The shop's **reading** is the smallest of its `r` cells.

The scans come one after another. Scan `i` says that shop `ids[i]` handed over `amounts[i]` parcels. For each scan, take the shop's reading $m$ **before** the scan, and let $v = m + \text{amount}$. Then raise each of the shop's `r` cells that is **below** $v$ to $v$. Cells that are already $v$ or more stay as they are.

After all scans, find:

- the reading of every shop in `asked` (it may be a shop that never came);
- the promised limit $\frac{e}{w} \cdot N$, where $e = 2.71828...$ is the base of the natural log and $N$ is the sum of all amounts;
- the **worst excess**: over **all** different shops that came in the scans, the largest value of reading minus true total.

**Write `board_counts(ids, amounts, asked, a, b, p, w)`.** `ids`, `amounts` and `asked` are 1-D integer arrays, `a` and `b` have length `r`. Return the readings of `asked` in the given order, the limit, and the worst excess.

The program around your function reads the cases and prints the results.
