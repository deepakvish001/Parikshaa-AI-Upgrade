**Find the fraction `p/q` (positive integers) that is at least `a/b` and strictly less than `c/d`, with the smallest `q`, and among those the smallest `p`; also count the moves needed to reach it from the root of the tree below.**

The **Stern-Brocot tree**: start with the bounds `0/1` and `1/0`. The **mediant** of bounds `l/r` and `u/v` is `(l + u)/(r + v)`. The root is the mediant `1/1`. From a mediant, a **move left** makes it the new upper bound, a **move right** the new lower bound, and the next mediant is taken. Every positive fraction appears exactly once, in lowest terms.

Write the function `gateRatio(a, b, c, d)` (in Python and C: `gate_ratio`) that returns `p`, `q` and the number of moves.
