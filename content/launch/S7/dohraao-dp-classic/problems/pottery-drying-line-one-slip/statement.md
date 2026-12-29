Pick the most pots, in line order, that rise in height with at most one exception.

- From left to right, pot `i` is `h[i]` cm tall.
- Picked pots keep their left to right order.
- Each picked pot should be **strictly taller** than the picked pot before it.
- **At most one** exception is allowed: one place where the next picked pot is not taller (shorter or equal). The rise then continues from that pot.

**Return the largest number of pots in the photo.**

Write the function `mostPots(h)` (in Python and C: `most_pots`) that returns this number.
