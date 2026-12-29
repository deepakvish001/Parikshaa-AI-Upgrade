Find the longest pattern that appears twice in a diary, with each letter of the second copy at least `g` places after its partner.

The string `s` has one letter for each week. Pick weeks `p1 < p2 < ... < pL` for the first copy and weeks `q1 < q2 < ... < qL` for the second copy.

- For every `t`, week `pt` and week `qt` have the same letter.
- **Every week of the second copy must be at least `g` weeks after its partner**: `qt - pt ≥ g`.
- A week may be part of both copies, in different steps.

**Return the largest possible length `L`.** If no pair of weeks works, the answer is `0`.

Write the function `longestRepeat(s, g)` (in Python and C: `longest_repeat`).
