At the onion mandi every lot is the same size, so each one needs exactly `p` minutes on the team's **only scale**. Lot `i` reaches the scale at minute `r[i]` and its weighing must be **finished** by minute `d[i]`, when the buyer's truck leaves.

A weighing cannot be paused. It starts at a whole minute, not before the lot arrives, and only when the scale is free. The team knows all the arrival and truck times in advance and may keep the scale idle on purpose.

**Find the earliest minute by which all lots can be weighed with every truck time met.** If no order and timing can do it, the answer is `-1`.

Write the function `closingMinute(p, r, d)` (in Python and C: `closing_minute`) that returns it.
