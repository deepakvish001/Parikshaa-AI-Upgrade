**Count the different ways to hang `r` red and `y` yellow lanterns on `n` poles in a line, modulo `1000000007`.**

- At most one lantern goes on a pole. Lanterns of the same colour look exactly alike.
- Two lanterns are **neighbours** if there is no lantern on any pole between them.
- Two red neighbours need **at least `p` empty poles** between them.
- Two yellow neighbours need **at least `q` empty poles** between them.
- A red and a yellow neighbour may even be side by side.
- Two ways differ if some pole is empty in one and not in the other, or holds another colour.

Write the function `countRows(n, r, y, p, q)` (in Python and C: `count_rows`) that returns this count.
