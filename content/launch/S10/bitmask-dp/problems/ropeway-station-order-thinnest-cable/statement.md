Choose the order of villages on a line so that the busiest section carries as few people as possible.

- A ropeway joins `n` villages in a line. The cable between neighbours is a **section**, so there are `n - 1` sections.
- There are `m` groups. Each group has `c` people and a list of villages it must tour together.
- A group rides from the first of its villages on the line to the last, so it uses a section exactly when at least one of its villages is on each side.
- The **load** of a section is the number of people using it. The cable must bear the largest load.

**Find the smallest possible largest load over all orders of the villages.**

Write the function `thinnestCable(n, groups)` (in Python and C: `thinnest_cable`) that returns this value.
