Two boreholes were drilled near a coal field. Each has a log: a string with one letter for each metre, from top to bottom, that names the kind of rock. Once both places had the same layers, but the earth moved. You explain the difference between log `A` and log `B` by going through both from top to bottom, in order, and dividing them completely into these parts:

- **Pair:** the next metre of `A` and the next metre of `B` belong together. This is free if the letters are equal and costs `change` if they differ.
- **Lost block:** the next `L ≥ 1` metres of one log have no partner in the other log. This costs `open + step · L`.

A block lies in one log only. If a lost block of `A` stands right next to a lost block of `B`, they are two blocks and both pay `open`.

**Find the smallest total cost of explaining both logs, if it is at most `limit`.** If the smallest cost is larger than `limit`, the answer is `-1`.

Write the function `matchCost(a, b, change, open, step, limit)` (in Python and C: `match_cost`) that returns the answer.
