Farhan writes the billing program of a grocery shop in Nashik. Every bill has two words: the **payment mode** (such as `cash` or `upi`) and the **basket size** (such as `small` or `large`). A model can only read numbers.

Payment modes have no order, so each mode gets a switch of its own: `1` if the bill has this mode, `0` if not. Basket sizes do have an order, so a size becomes one number, its place in that order.

**Write `switch_rows(old_modes, modes, order, sizes)`.** All four are 1-D arrays of words.

- `old_modes` holds the modes of last year's bills. Each different mode in it gets one switch column. The columns stand in **dictionary order** of the modes.
- `modes` and `sizes` hold the two words of each new bill.
- `order` lists the basket sizes from the smallest to the largest, each once. The first has place `0`, the next `1`, and so on.

Return a 2-D array of whole numbers with one row for each new bill: first the switches, then one last column with the place of the size.

Two things can go wrong with a new bill. A mode that is not in `old_modes` turns on **no switch**: all of them are `0`. A size that is not in `order` gets the place `-1`.
