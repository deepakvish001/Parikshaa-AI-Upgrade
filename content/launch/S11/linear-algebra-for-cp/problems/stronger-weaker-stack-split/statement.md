Two joiners share `n` offcuts of wood. Offcut `i` has a grain code `codes[i]`. **Every** offcut goes to exactly one of the two joiners, and a joiner may get none. Each glues his offcuts into one bundle, and the code of a bundle is the XOR of the codes in it (`0` for an empty bundle).

A table needs both bundles, so it is only as good as the smaller of the two bundle codes.

**Find the largest possible value of the smaller bundle code.**

Write the function `bestWeakerBundle(codes)` (in Python and C: `best_weaker_bundle`).
