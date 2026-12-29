Turn each bill's **payment mode** (such as `cash` or `upi`) and **basket size** (such as `small` or `large`) into numbers.

Modes have no order, so each mode gets its own switch: `1` if the bill has this mode, `0` if not. Sizes have an order, so a size becomes its place in that order.

**Write `switch_rows(old_modes, modes, order, sizes)`.** All four are 1-D arrays of words.

- `old_modes` holds the modes of last year's bills. Each different mode in it gets one switch column. The columns stand in **dictionary order** of the modes.
- `modes` and `sizes` hold the two words of each new bill.
- `order` lists the basket sizes from smallest to largest, each once. The first has place `0`, the next `1`, and so on.

**Return a 2-D array of whole numbers** with one row per new bill: first the switches, then one last column with the place of the size.

- A mode that is not in `old_modes` turns on **no switch**: all of them are `0`.
- A size that is not in `order` gets the place `-1`.
