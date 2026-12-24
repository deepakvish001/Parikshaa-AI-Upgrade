A tailor has a patchwork strip `a`, one small letter per patch colour. A customer wants the strip `b`. Each old patch is kept, dyed or cut out, and each new patch comes from an old one or is stitched in fresh. Order is never changed.

- Dyeing one patch to another colour costs `c`. Keeping a patch of the right colour is free.
- Cutting out a run of `len` neighbouring old patches costs `o + len × e`: the fee `o` is for opening the seam once.
- Stitching in a run of `len` neighbouring new patches also costs `o + len × e`.

**Find the least total cost to turn `a` into `b`.**

Write the function `cheapestRemake(a, b, c, o, e)` (in Python and C: `cheapest_remake`).
