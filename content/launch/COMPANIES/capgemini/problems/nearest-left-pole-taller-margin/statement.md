For every pole, find the nearest pole on its left that is at least `d` metres taller. The `n` poles are numbered 1 to `n` from left to right, and pole `i` has height `h[i]`.

Every pole needs a wire to a pole on its **left** that is **at least `d` metres taller** than itself. Among all such poles, the wire goes to the **nearest** one.

**For every pole, find the number of the pole its wire goes to, or 0 if no pole on its left is tall enough.**

Write the function `wirePoles(h, d)` (in Python and C: `wire_poles`) that returns the `n` answers in order.
