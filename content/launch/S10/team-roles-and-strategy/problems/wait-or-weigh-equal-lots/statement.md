There is **one scale**, and every lot needs exactly `p` minutes on it. Lot `i` reaches the scale at minute `r[i]` and its weighing must be **finished** by minute `d[i]`.

- A weighing cannot be paused.
- It starts at a whole minute, not before the lot arrives, and only when the scale is free.
- All arrival and deadline times are known in advance, and you may keep the scale idle on purpose.

**Find the earliest minute by which all lots can be weighed with every deadline met.** If no order and timing can do it, the answer is `-1`.

Write the function `closingMinute(p, r, d)` (in Python and C: `closing_minute`) that returns it.
