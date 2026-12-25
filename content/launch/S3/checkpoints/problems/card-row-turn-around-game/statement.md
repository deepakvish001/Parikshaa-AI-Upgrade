Children play a card game with one row of cards on a table. The row is empty at the start. There are `q` commands:

- `A x`: put a card with number `x` at the **right** end of the row.
- `T`: take away the card at the **left** end and say its number. If the row is empty, say `-1`.
- `F`: turn the whole row around. The left end becomes the right end.

**Find all the numbers said, in order.**

Write the function `playRow(q, commands)` (in Python and C: `play_row`) that returns these numbers.
