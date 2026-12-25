A long road leads to the university library. A point on it is the number of metres from the main gate, from `0` to `10^9`. Student readers live along this road, and many can live at the same point. At the start nobody lives there.

The library wants to keep a box where readers drop their returned books. Events happen one by one:

- `1 x w`: `w` readers move in at point `x`. If `w` is negative, `-w` readers move out of point `x`.
- `2 a b`: the municipality allows the box only between points `a` and `b`, both included. The **cost** of a box at point `p` is the total walking distance, the sum of `|x - p|` over all readers. **Find the point `p` in `[a, b]` with the smallest cost, and that cost.** If several points have the smallest cost, take the smallest point.

Nothing is placed for good: every event of type `2` is only a question.

Write the function `dropBoxes(events)` (in Python and C: `drop_boxes`) that returns a pair (point, cost) for every event of type `2`, in order.
