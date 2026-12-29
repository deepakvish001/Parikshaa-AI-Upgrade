There are `n` stage hands and `m` stages, and every hand must be sent to exactly one stage. **Find the smallest total of travel and tea.** If some hand cannot be placed, the answer is `-1`.

- Sending hand `i` to stage `j` costs `d[i][j]` rupees of travel. If `d[i][j]` is `-1`, that hand cannot work on that stage.
- If `k` hands work on stage `j`, its tea bill is `c[j] * k * k` rupees.

Write the function `cheapestCrew(n, m, c, d)` (in Python and C: `cheapest_crew`) that returns this total.
