Lay `1 × k` planks on an `n × m` floor so that as few squares as possible stay bare, and draw it.

- You have as many planks as you like.
- A plank covers exactly `k` squares in a straight line, **flat** (in one row) or **standing** (in one column).
- Planks must not overlap, stick out or be cut.

Draw a square under a flat plank as `-`, under a standing plank as `|`, and a bare one as `.`. A drawing is correct when every unbroken run of `-` in a row, and of `|` in a column, has a length divisible by `k`. Any best floor is accepted.

Write the function `layPlanks(n, m, k)` (in Python and C: `lay_planks`). **Return the `n` rows.** In Java it fills the array `g`, which starts with dots. In C it writes them into `grid`, row after row, `n·m` characters in all.
