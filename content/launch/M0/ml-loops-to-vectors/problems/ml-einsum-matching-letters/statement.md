Compute three bills of a school fair; try one `np.einsum` line for each.

`np.einsum` says **with letters** which numbers multiply and which are added, as in `np.einsum("ij,j->i", A, v)`.

- Before the arrow each array gets one letter per axis: table `A` has rows `i` and columns `j`; list `v` has places `j`.
- **The same letter means the same place**, so `A[i, j]` is multiplied by `v[j]`.
- After the arrow are the letters you keep. **A missing letter is added up.** Here `j` is gone, so each row `i` gets one sum.

The three bills:

1. **Total money.** Item `i` costs `price[i]` and `sold[i]` pieces were sold. Multiply item by item and add all: one number.
2. **Pack prices.** Every item is also sold in packs of `packs[j]` pieces. Make the table with `price[i] * packs[j]` in row `i`, column `j`.
3. **Money of each stall.** `stall_price` and `stall_sold` have the same shape: a row per stall, a column per item. Multiply box by box and add inside each row: one number per stall.

**Write `fair_bills(price, sold, packs, stall_price, stall_sold)`** and **return the three results in this order.**
