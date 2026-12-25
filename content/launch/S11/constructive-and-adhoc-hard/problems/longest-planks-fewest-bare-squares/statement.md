An architect's room is a floor of `n` rows and `m` columns of unit squares. She has as many planks as she likes, all of the same size: `1 × k`.

A plank covers exactly `k` squares in a straight line, either **flat** (side by side in one row) or **standing** (one below the other in one column). Planks must not overlap or stick out of the room, and they cannot be cut.

**Lay planks so that as few squares as possible stay bare, and draw the floor.** Any best floor is accepted.

In the drawing, a square under a flat plank is `-`, under a standing plank `|`, and a bare square is `.`. A drawing is correct when every unbroken run of `-` in a row has a length divisible by `k`, and every unbroken run of `|` in a column too.

Write the function `layPlanks(n, m, k)` (in Python and C: `lay_planks`) that returns the `n` rows of the drawing. In Java it fills the array `g`, which starts with dots. In C it writes them into `grid`, row after row, `n·m` characters in all.
