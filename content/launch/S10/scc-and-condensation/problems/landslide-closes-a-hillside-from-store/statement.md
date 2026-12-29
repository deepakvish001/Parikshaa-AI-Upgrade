For every village, total the sizes of all hillsides whose landslide would cut it off from the store.

The store is in village `1`. There are `n` villages and `m` **one-way** tracks; a track `u v` leads from `u` to `v`.

Two villages lie on the same **hillside** if mules can go from each of them to the other. So every village belongs to exactly one hillside, maybe alone.

A landslide closes **one whole hillside**: no mule can enter or cross any village of it. A landslide on hillside `H` **cuts off** village `v` if mules from the store could reach `v` before, and cannot afterwards. A closed village counts as cut off, and so does every village when the store's hillside is closed.

**For every village `v`, return the total number of villages in all hillsides whose landslide would cut `v` off.**

Write the function `cutOff(n, edges)` (in Python and C: `cut_off`) that returns these `n` numbers in village order.
