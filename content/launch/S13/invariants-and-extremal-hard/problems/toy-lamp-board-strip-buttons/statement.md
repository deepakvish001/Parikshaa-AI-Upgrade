**Find the smallest number of lamps that can be lit at the end, after flipping strips of lamps.** The board has `R` rows and `C` columns, and each lamp is lit (`1`) or dark (`0`). There are two buttons:

- The first flips any `a` lamps side by side in one row.
- The second flips any `b` lamps one below the other in one column.

A strip must lie fully inside the board. Flipping turns a lit lamp dark and a dark lamp lit. You choose the strip each time, and may press the buttons any number of times, in any order.

Write `fewestLit(a, b, board)` (in Python and C: `fewest_lit`) that returns this number.
