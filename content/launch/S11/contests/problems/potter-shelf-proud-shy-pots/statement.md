`n` pots of different heights are called `1` to `n`, shortest to tallest. All go in one row on a shelf.

Pot `i` has a mood, given by letter `i` of the string `mood`:

- `P` (proud): every pot **next to it** must be shorter than it.
- `S` (shy): every pot **next to it** must be taller than it.
- `A` (easy): no rule.

A pot in the middle has two neighbours, a pot at an end only one, and the rule speaks only about neighbours that exist. A single pot has none.

**Count the rows that make every pot happy**, modulo `1000000007`. Two rows are different if at some place they hold pots of different heights.

Write the function `shelfRows(n, mood)`; letter `i` of `mood` (counting from 1) is the mood of pot `i`.
