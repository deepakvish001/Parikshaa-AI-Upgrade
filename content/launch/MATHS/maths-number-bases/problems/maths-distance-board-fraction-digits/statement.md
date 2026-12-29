**Write `p/q` in base `b` with exactly `k` digits after the point.**

- Digits worth `10` to `35` are the letters `A` to `Z`.
- After the point, the first place is worth `1/b`, the second `1/(b·b)`, and so on: `0.11` in base `2` is `1/2 + 1/4 = 3/4`.
- Do not round: cut off everything after the `k`-th digit.
- Write zeros if the number ends early.

Write the function `boardText(p, q, b, k)` (in Python and C: `board_text`) that returns the text.
