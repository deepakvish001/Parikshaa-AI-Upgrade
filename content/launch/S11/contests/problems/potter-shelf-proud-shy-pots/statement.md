A potter has `n` pots, all of different heights. Call them `1` to `n`, from the shortest to the tallest. She will place all of them in one row on a shelf.

Each pot has a mood, given by the letter at its height in the string `mood`:

- `P` (proud): every pot **next to it** must be shorter than it.
- `S` (shy): every pot **next to it** must be taller than it.
- `A` (easy): it does not care.

A pot in the middle of the row has two neighbours. A pot at either end has only one, and the rule speaks only about the neighbours that exist. A single pot has none.

**Count the rows that make every pot happy**, modulo `1000000007`. Two rows are different if at some place they hold pots of different heights.

Write the function `shelfRows(n, mood)`; letter `i` of `mood` (counting from 1) is the mood of pot `i`.
