A feeder line has `n` poles in a row, and pole `1` is next to the substation. Each pole has a voltage meter. Voltage should not go **up** as we move away from the substation. A span between poles `j` and `j+1` is **wrong** if the reading at `j+1` is strictly greater than the reading at `j`.

The control room handles `q` messages:
- `1 i x`: the meter of pole `i` now reads `x`.
- `2 l r`: count the wrong spans with both poles inside `l..r`.

**Answer every message of type 2.** Write the function `risingJoints(n, volt, ops)` (in Python and C: `rising_joints`) that returns these counts in order.
