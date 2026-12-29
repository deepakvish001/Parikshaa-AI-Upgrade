**For each given person `x`, find the number of people in the team of `x`.**

- `n` people are numbered `1` to `n`.
- Person `i` invited persons `2i` and `2i + 1`, if those numbers are at most `n`. Everyone except person `1` was invited by exactly one person.
- The **team** of `x` is `x`, the people `x` invited, the people they invited, and so on.

You get `q` questions.

Write `teamSizes(n, asked)` (in Python and C: `team_sizes`) that returns the answers in order.
