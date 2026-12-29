**Find the total number of bags left on the table, added over the audits of every stretch.**

- There are `n` bags in a row. Bag `i` carries the number `a[i]`.
- An **audit** takes one stretch of neighbouring bags.
- Then this repeats: pick two bags **next to each other** whose numbers are **both even or both odd**, remove both, and close the gap. It stops when no such pair is left.
- **Every** stretch is audited once. The number left in one audit does not depend on which pairs are picked.

Write the function `totalLeft(a)` (in Python and C: `total_left`).
