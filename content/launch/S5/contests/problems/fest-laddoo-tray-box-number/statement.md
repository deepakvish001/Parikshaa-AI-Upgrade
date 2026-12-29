Find which box a given laddoo ends up in, and how many laddoos that box holds.

`n` laddoos lie in a row, numbered `1` to `n` from the left.

- A tray with **at most `k`** laddoos becomes **one box**.
- Otherwise it is cut in two: the **left** tray gets the first `⌈x/2⌉` of its `x` laddoos, the **right** tray the other `⌊x/2⌋`. Both are packed the same way, left first.

Boxes are numbered `1, 2, 3, ...` in packing order, which is left to right.

**For laddoo `p`, return its box number and how many laddoos that box holds.** There are `t` questions.

Write the function `findBox(n, k, p)` (in Python and C: `find_box`) for one question.
