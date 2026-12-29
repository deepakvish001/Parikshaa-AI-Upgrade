Count parcels per shop approximately with a small `r` by `w` board (count-min sketch, conservative update).

**Write `board_counts(ids, amounts, asked, a, b, p, w)`.** `ids`, `amounts`, `asked` are 1-D integer arrays; `a`, `b` have length `r`. All cells start at 0. In row `j`, shop `x` uses column

$$h_j(x) = \big((a_j \cdot x + b_j) \bmod p\big) \bmod w$$

A shop's **reading** is the smallest of its `r` cells. Scans come in order: scan `i` says shop `ids[i]` handed over `amounts[i]` parcels. With $m$ the reading **before** the scan and $v = m + \text{amount}$, raise each of its `r` cells that is **below** $v$ to $v$; others stay.

After all scans, return:

- the readings of shops in `asked`, in order (a shop may never have come);
- the limit $\frac{e}{w} \cdot N$, with $e = 2.71828...$ and $N$ the sum of all amounts;
- the **worst excess**: over **all** different shops that came, the largest reading minus true total.
