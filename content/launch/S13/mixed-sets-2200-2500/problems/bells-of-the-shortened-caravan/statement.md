**Count the pairs `(l, r)` such that removing camels `l, l + 1, ..., r` leaves a repeating word.** `n` camels walk in a line, and camel `i` has a bell with letter `s_i`. The word `s` is all letters from first to last.

- The removed camels are neighbours, with `1 ≤ l ≤ r ≤ n`, and at least one camel must remain.
- The others close the gap and keep their order.
- The remaining word is **rhythmic** if it is some shorter word said two or more times in a row, like `abab` or `ccc`.

Different pairs count separately, even if the same word is left.

Write `countCuts(s)` (in Python and C: `count_cuts`; in C it also gets the length `n`) that returns this count.
