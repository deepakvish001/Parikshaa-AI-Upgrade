Cover every square of an `n` by `m` room except one pillar with two-square planks, using exactly `h` flat ones, or say that there is no such floor.

- The **pillar** is in row `r` and column `c`.
- A **flat** plank covers two squares side by side in a row. A **standing** plank covers two squares one below the other.
- Planks must not overlap, stick out or cover the pillar.
- Exactly `h` planks are flat; all others are standing.

Draw the pillar as `#`, a square under a flat plank as `-` and under a standing plank as `|`. So every unbroken run of `-` in a row, and of `|` in a column, has even length. Any correct drawing is accepted.

Write the function `layPlanks(n, m, h, r, c)` (in Python and C: `lay_planks`). **Return the `n` rows, or an empty list (in C: `NULL`) if there is none.**
