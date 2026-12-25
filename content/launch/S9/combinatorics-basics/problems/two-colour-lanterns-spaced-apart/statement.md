A mela lane has `n` poles in a straight line. You must hang `r` red lanterns and `y` yellow lanterns on them, at most one lantern on a pole. Lanterns of the same colour look exactly alike.

Two lanterns are **neighbours** if there is no lantern on any pole between them. Lanterns of one colour glare when they are close:

- two red neighbours need **at least `p` empty poles** between them,
- two yellow neighbours need **at least `q` empty poles** between them,
- a red and a yellow neighbour may even be on poles side by side.

**Count the different ways to decorate the lane**, modulo `1000000007`. Two ways differ if some pole is empty in one and not in the other, or holds another colour.

Write the function `countRows(n, r, y, p, q)` (in Python and C: `count_rows`) that returns this count.
