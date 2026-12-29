Readers live at points of a road from `0` to `10^9`; many can live at the same point, and at the start nobody lives there. Events happen one by one:

- `1 x w`: `w` readers move in at point `x`. If `w` is negative, `-w` readers move out of point `x`.
- `2 a b`: a box is allowed only between points `a` and `b`, both included. The **cost** of a box at point `p` is the sum of `|x - p|` over all readers. **Find the point `p` in `[a, b]` with the smallest cost, and that cost.** If several points have the smallest cost, take the smallest point.

Every event of type `2` is only a question: nothing is placed for good.

Write the function `dropBoxes(events)` (in Python and C: `drop_boxes`) that returns a pair (point, cost) for every event of type `2`, in order.
