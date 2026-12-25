Toy maker Harish has built a board of lamps with `R` rows and `C` columns. Each lamp is lit (`1`) or dark (`0`). The board has two buttons.

- The first button flips any `a` lamps that stand side by side in one row.
- The second button flips any `b` lamps that stand one below the other in one column.

A strip must lie fully inside the board. To flip a lamp means that a lit lamp goes dark and a dark lamp lights up. Harish chooses the place of the strip each time, and he may press the buttons as often as he likes, in any order.

**Find the smallest number of lamps that can be lit at the end.**

Write the function `fewestLit(a, b, board)` (in Python and C: `fewest_lit`) that returns this number.
