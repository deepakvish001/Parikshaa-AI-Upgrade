Find the cable that crosses the most others.

- Poles on a road are numbered left to right. There are `n` cables; cable `i` goes from pole `a` to `b` with `a < b`, hanging in a loop above the road.
- Cables `(a, b)` and `(c, d)` **cross** if `a < c < b < d` or `c < a < d < b`.
- Cables sharing a pole, or lying one inside the other, do **not** cross.

Remove the cable that crosses the most others; on a tie, the smallest number. **Print that cable's number, how many cables it crosses, and how many crossing pairs remain after removing it.**

Write the function `worstCable(n, cables)` (in Python and C: `worst_cable`).
