A village has `n` electric poles in one straight row, numbered 1 to `n` from left to right. Pole `i` has height `h[i]`.

Every pole needs a support wire to a pole on its **left**. The other pole must be **at least `d` metres taller** than this pole. Among all such poles, the wire goes to the **nearest** one.

**For every pole, find the number of the pole its wire goes to, or 0 if no pole on its left is tall enough.**

Write the function `wirePoles(h, d)` (in Python and C: `wire_poles`) that returns the `n` answers in order.
