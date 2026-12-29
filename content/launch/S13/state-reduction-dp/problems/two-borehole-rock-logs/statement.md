**Find the smallest cost of aligning logs `A` and `B`, or `-1` if it is larger than `limit`.** Each log is a string, one letter per metre. Go through both from top to bottom and divide them completely into:

- **Pair:** the next metre of each; free if the letters are equal, else costs `change`.
- **Lost block:** the next `L ≥ 1` metres of one log with no partner; costs `open + step · L`.

A block lies in one log only. A lost block of `A` next to one of `B` makes two blocks, and both pay `open`.

Write `matchCost(a, b, change, open, step, limit)` (in Python and C: `match_cost`) that returns the answer.
