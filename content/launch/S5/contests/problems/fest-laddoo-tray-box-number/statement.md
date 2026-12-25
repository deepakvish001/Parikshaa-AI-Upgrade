For the college fest, `n` laddoos lie in one long row on a tray, numbered `1` to `n` from the left. They are packed like this.

- If a tray holds **at most `k`** laddoos, it becomes **one box**.
- Otherwise it is cut into two trays: the **left** tray gets the first `⌈x/2⌉` of its `x` laddoos and the **right** tray gets the other `⌊x/2⌋`. Then both trays are packed the same way, the left one first.

Boxes are numbered `1, 2, 3, ...` in the order they are packed, which is from left to right.

**For laddoo number `p`, find the number of its box and how many laddoos that box holds.** There are `t` questions.

Write the function `findBox(n, k, p)` (in Python and C: `find_box`) for one question.
