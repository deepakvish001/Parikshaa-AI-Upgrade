Poles stand on a straight road, numbered from left to right. A company has strung `n` cables. Cable `i` goes from pole `a` to pole `b` with `a < b`, and it hangs in a loop above the road.

Two cables **cross** when exactly one end of one cable lies strictly between the ends of the other, and its other end lies strictly outside. In other words, cables `(a, b)` and `(c, d)` cross if `a < c < b < d` or `c < a < d < b`. Cables that share a pole, or lie one inside the other, do **not** cross.

The board will remove **one** cable: the one that crosses the most other cables. If several tie, it removes the one with the smallest number.

**Print the number of that cable, how many cables it crosses, and how many crossing pairs remain after it is removed.**

Write the function `worstCable(n, cables)` (in Python and C: `worst_cable`).
