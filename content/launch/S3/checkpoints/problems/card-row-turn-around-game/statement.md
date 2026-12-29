Run `q` commands on a row of cards and **find all the numbers said, in order.** The row is empty at the start.

- `A x`: put a card with number `x` at the **right** end.
- `T`: take away the card at the **left** end and say its number. If the row is empty, say `-1`.
- `F`: turn the whole row around. The left end becomes the right end.

Write the function `playRow(q, commands)` (in Python and C: `play_row`) that returns these numbers.
