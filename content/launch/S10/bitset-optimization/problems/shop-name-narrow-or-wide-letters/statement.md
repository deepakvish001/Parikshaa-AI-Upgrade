Choose one of two widths for every letter so that the total width is as close to `g` as possible.

- The name has `n` letters, each painted once in one row with no gaps.
- Letter `i` takes `a[i]` units in one style or `b[i]` units in the other.
- The board space has width `g`. The name may be shorter or longer.

**Find the total width closest to `g`.** If a shorter and a longer total are equally close, take the shorter.

Write the function `bestWidth(g, a, b)` (in Python and C: `best_width`) that returns the total.
