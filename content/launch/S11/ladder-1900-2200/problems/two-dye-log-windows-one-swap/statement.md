A log has `n` drops, and drop `p` has colour code `c_p`. Each of `q` checks names two stretches of the same length `len`, one starting at drop `i` and the other at drop `j`. The mix of a stretch is **how many drops of each colour** it has, not their order. **For each check, print one of these:**

- The two mixes are equal: print `0 0`.
- They differ in exactly one drop: changing one drop of colour `x` in the first stretch into colour `y` (`x ≠ y`) makes it equal to the second. **Print `x y`.**
- Anything else: print `-1 -1`.

The stretches may overlap.

Write the function `compareWindows(colours, checks)` (in Python and C: `compare_windows`) that returns the pair for every check.
