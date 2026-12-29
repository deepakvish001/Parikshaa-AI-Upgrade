Count the places in a range where voltage goes up.

- A line has `n` poles in a row, pole `1` next to the substation. Each has a voltage meter.
- A span between poles `j` and `j+1` is **wrong** if the reading at `j+1` is strictly greater than at `j`.

There are `q` messages:

- `1 i x`: the meter of pole `i` now reads `x`.
- `2 l r`: count the wrong spans with both poles inside `l..r`.

**Answer every message of type 2.** Write the function `risingJoints(n, volt, ops)` (in Python and C: `rising_joints`) that returns these counts in order.
