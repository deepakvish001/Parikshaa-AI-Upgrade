An architect's room is a grid of `n` rows and `m` columns of unit squares. One square, in row `r` and column `c`, is taken by a **pillar**.

She wants to cover **every other square** with wooden planks. Each plank covers exactly two neighbouring squares. A **flat** plank covers two squares side by side in a row. A **standing** plank covers two squares one below the other in a column. Planks must not overlap, stick out of the room or cover the pillar.

For the look of the floor she wants **exactly `h` flat planks**. All the others are standing.

**Draw one such floor, or say that there is none.** Any correct drawing is accepted.

In the drawing, the pillar is `#`, a square under a flat plank is `-`, and a square under a standing plank is `|`. So every unbroken run of `-` in a row, and of `|` in a column, must have an even length.

Write the function `layPlanks(n, m, h, r, c)` (in Python and C: `lay_planks`) that returns the `n` rows of the drawing, or an empty list (in C: `NULL`) if there is no such floor.
