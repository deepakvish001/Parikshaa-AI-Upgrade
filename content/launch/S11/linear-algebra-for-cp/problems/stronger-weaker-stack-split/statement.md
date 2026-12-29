There are `n` offcuts, and offcut `i` has a grain code `codes[i]`. **Split them between two joiners so that the smaller of the two bundle codes is as large as possible, and print that value.**

- **Every** offcut goes to exactly one of the two joiners, and a joiner may get none.
- The code of a bundle is the XOR of the codes in it (`0` for an empty bundle).

Write the function `bestWeakerBundle(codes)` (in Python and C: `best_weaker_bundle`).
