Kamla's farm diary has one letter for each week: the work done that week. She looks for a pattern that was done **twice**. She picks weeks `p1 < p2 < ... < pL` for the first time and weeks `q1 < q2 < ... < qL` for the second time. For every `t`, week `pt` and week `qt` have the same letter.

The soil needs rest, so **every week of the second time must be at least `g` weeks after its partner**: `qt - pt ≥ g`. A week may be part of both times, in different steps.

**Find the largest possible length `L`.** If no pair of weeks works, the answer is `0`.

Write the function `longestRepeat(s, g)` (in Python and C: `longest_repeat`).
