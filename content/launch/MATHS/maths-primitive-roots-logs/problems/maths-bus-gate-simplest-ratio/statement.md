At a bus stand the manager wants a ratio `p/q` of city buses to village buses, with `p` and `q` positive integers. The ratio must be **at least** `a/b` and **strictly less than** `c/d`. Among all such fractions he takes the one with the smallest `q`, and among those the smallest `p`.

The fractions can be arranged in a tree (the Stern-Brocot tree). Start with the bounds `0/1` and `1/0`. The **mediant** of two bounds `l/r` and `u/v` is `(l + u)/(r + v)`. The root is the mediant `1/1`. From a mediant, a **move left** makes it the new upper bound, a **move right** makes it the new lower bound, and the next mediant is taken. Every positive fraction appears exactly once, in lowest terms.

**For each case print the chosen `p` and `q`, and the number of moves needed to reach `p/q` from the root.**

Write the function `gateRatio(a, b, c, d)` (in Python and C: `gate_ratio`) that returns `p`, `q` and the number of moves.
