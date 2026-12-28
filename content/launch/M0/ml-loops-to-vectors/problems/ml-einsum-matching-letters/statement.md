`np.einsum` lets you say **with letters** which numbers meet and which are added. Example: `np.einsum("ij,j->i", A, v)`.

- Before the arrow, each array gets one letter per axis. Table `A` has rows `i` and columns `j`; list `v` has places `j`.
- **The same letter means the same place.** So `A[i, j]` is multiplied by `v[j]`.
- After the arrow stand the letters you keep. **A letter that is missing there is added up.** Here `j` is gone, so each row `i` gets one sum.

Now the school fair needs three bills.

1. **Total money.** Item `i` costs `price[i]` and `sold[i]` pieces were sold. Multiply item by item and add everything: one number.
2. **Pack prices.** Every item is also sold in packs of `packs[j]` pieces. Make the table with `price[i] * packs[j]` in row `i`, column `j`.
3. **Money of each stall.** Each stall has its own prices. `stall_price` and `stall_sold` are tables of the same shape: a row for each stall, a column for each item. Multiply box by box and add inside each row: one number for each stall.

**Write `fair_bills(price, sold, packs, stall_price, stall_sold)`** and return the three results in this order. Try one `np.einsum` line for each.
