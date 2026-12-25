A dye vat can show `m` shades, with codes `0` to `m-1`. A stirring machine changes the shade: if the vat shows code `x`, after one stir it shows `(a · x) mod m`. Here `a` and `m` have no common factor greater than 1.

Start at any shade and keep stirring. Sooner or later the start shade comes back. The shades seen until then form a **loop**, and its **length** is the number of different shades in it. Every shade lies in exactly one loop.

The dyer likes short loops. **Count the loops whose length is at most `T`.**

Write the function `shortLoops(m, a, t)` (in Python and C: `short_loops`) that returns the count.
