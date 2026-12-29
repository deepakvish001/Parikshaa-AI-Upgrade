A dye vat has `m` shades, with codes `0` to `m-1`. One stir changes code `x` to `(a · x) mod m`, where `a` and `m` have no common factor greater than 1. **Count the loops of shades whose length is at most `T`.**

- Start at any shade and keep stirring. Sooner or later the start shade comes back.
- The shades seen until then form a **loop**.
- The **length** of a loop is the number of different shades in it.
- Every shade lies in exactly one loop.

Write the function `shortLoops(m, a, t)` (in Python and C: `short_loops`) that returns the count.
