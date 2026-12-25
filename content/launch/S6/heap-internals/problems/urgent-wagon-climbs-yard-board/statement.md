A railway yard has a board with numbered slots `1, 2, 3, ...`. Each slot shows the due time of one wagon. The slot above slot `i` is slot `i / 2` (rounded down). On the board now, no wagon is due earlier than the wagon in the slot above it.

A new wagon with due time `x` is written in slot `n + 1`. While it is due **strictly earlier** than the wagon in the slot above, the two wagons swap slots.

**Find the slot where the new wagon stops, and the board after that.**

Write the function `addWagon(board, x)` (in Python and C: `add_wagon`) that adds the wagon to the board and returns its slot.
