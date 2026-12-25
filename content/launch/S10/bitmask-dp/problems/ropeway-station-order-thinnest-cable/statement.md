A single ropeway will join `n` villages. The engineer chooses the order of the villages along the line. The piece of cable between two neighbouring stations is called a **section**, so there are `n - 1` sections.

There are `m` groups of people. Each group has `c` people and a list of villages that the group must tour together. The group rides from the first of its villages on the line to the last one. So it uses a section exactly when at least one of its villages is on each side of that section.

The **load** of a section is the number of people who use it. The cable has the same thickness everywhere, so it must bear the largest load.

**Find the smallest possible value of the largest load, over all orders of the villages.**

Write the function `thinnestCable(n, groups)` (in Python and C: `thinnest_cable`) that returns this value.
