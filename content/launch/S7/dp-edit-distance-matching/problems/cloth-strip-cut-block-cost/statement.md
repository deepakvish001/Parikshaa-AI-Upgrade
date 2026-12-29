Find the least cost to turn the patchwork strip `a` into `b`.

- Each strip is a string of small letters, one per patch colour.
- Each old patch is kept, dyed or cut out. Each new patch comes from an old one or is stitched in fresh. Order never changes.
- Dyeing one patch costs `c`. Keeping a patch of the right colour is free.
- Cutting out a run of `len` neighbouring old patches costs `o + len × e`.
- Stitching in a run of `len` neighbouring new patches also costs `o + len × e`.

**Return the least total cost.**

Write the function `cheapestRemake(a, b, c, o, e)` (in Python and C: `cheapest_remake`).
