Find the expected number of random picks until the shelf is empty.

There are `n` paper offcuts, and offcut `i` is `w[i]` wide and `h[i]` tall.

Each time, one remaining offcut is picked, each with equal chance. The picked offcut is thrown away, **along with every remaining offcut that is not wider and not taller** than it. Offcuts cannot be turned. Two offcuts of the same size remove each other.

**Return the expected number of picks modulo `998244353`.** A fraction `P/Q` is printed as `P · Q⁻¹ mod 998244353`.

Write the function `expectedPicks(n, w, h)` (in Python and C: `expected_picks`).
