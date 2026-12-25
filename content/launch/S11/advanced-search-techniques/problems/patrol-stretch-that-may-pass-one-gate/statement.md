A highway has `n` toll gates in a row. At gate `i` a police patrol would collect `a_i` challans and spend `b_i` minutes.

The patrol picks **a stretch of at least `L` consecutive gates**. It may also **skip at most one gate** of that stretch: it drives past, so that gate adds no challans and no minutes. The length `L` is counted before skipping.

**Find the highest possible rate (total challans) / (total minutes), as a fraction in lowest terms.**

Write the function `bestStretch(L, a, b)` (in Python and C: `best_stretch`) that returns the numerator and the denominator.
