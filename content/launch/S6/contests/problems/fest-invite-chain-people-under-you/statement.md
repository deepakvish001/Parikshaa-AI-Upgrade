For the college fest, `n` people registered. Their numbers are `1` to `n`, in the order they registered.

The invite chain is fixed: person `i` invited persons `2i` and `2i + 1`, if those numbers are at most `n`. Everyone except person `1` was invited by exactly one person.

The **team** of person `x` is `x`, the people `x` invited, the people they invited, and so on.

You get `q` questions. **For each given `x`, find the number of people in the team of `x`.**

Write the function `teamSizes(n, asked)` (in Python and C: `team_sizes`) that returns the answers in order.
