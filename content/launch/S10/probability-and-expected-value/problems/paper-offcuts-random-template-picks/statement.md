A printing press has `n` paper offcuts on a shelf. Offcut `i` is `w[i]` wide and `h[i]` tall.

Until the shelf is empty, the printer does this: he picks one of the remaining offcuts, each with equal chance, to make a set of small cards. He then throws away the picked offcut **and every remaining offcut that is not wider and not taller** than it. Offcuts cannot be turned. Two offcuts of the same size remove each other.

**Find the expected number of picks**, modulo `998244353`. A fraction `P/Q` is printed as `P · Q⁻¹ mod 998244353`.

Write the function `expectedPicks(n, w, h)` (in Python and C: `expected_picks`).
