**Add a wagon to the board, then find the slot where it stops and the board after that.**

- The board has slots `1, 2, 3, ...`, each showing the due time of one wagon. The slot above slot `i` is slot `i / 2` (rounded down).
- On the board now, no wagon is due earlier than the wagon in the slot above it.
- A new wagon with due time `x` is written in slot `n + 1`.
- While it is due **strictly earlier** than the wagon in the slot above, the two swap slots.

Write `addWagon(board, x)` (in Python and C: `add_wagon`) that adds the wagon and returns its slot.
