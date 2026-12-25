A dye workshop keeps a log of `n` drops. Drop `p` has colour code `c_p`. The mix in a stretch of the log depends only on **how many drops of each colour** it has, not on their order.

The inspector gives `q` checks. Each check names two stretches of the same length `len`: one starts at drop `i`, the other at drop `j`. The stretches may overlap. For each check, decide which of these is true:

- The two mixes are equal. Print `0 0`.
- They differ in exactly one drop: changing one drop of colour `x` in the first stretch into colour `y` (`x ≠ y`) makes it equal to the second. **Print `x y`.**
- Anything else. Print `-1 -1`.

Write the function `compareWindows(colours, checks)` (in Python and C: `compare_windows`) that returns the pair for every check.
