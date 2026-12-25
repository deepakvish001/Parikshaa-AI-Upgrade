A landowner lays out square gardens one after another. Garden `1` has side `a` and garden `2` has side `b`. From the third garden on, the side of garden `i` is `p` times the side of garden `i-1` plus `q` times the side of garden `i-2`.

**Find the total area of the first `n` gardens, modulo `1000000007`.** The area of a square with side `x` is `x` times `x`. The sides can grow huge, and only the total modulo `1000000007` is asked.

Write the function `totalArea(n, a, b, p, q)` (in Python and C: `total_area`) that returns it.
