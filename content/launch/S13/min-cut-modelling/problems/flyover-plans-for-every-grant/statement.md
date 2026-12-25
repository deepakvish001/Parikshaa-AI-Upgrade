A city has `n` flyover proposals. Building flyover `i` brings a net gain of `p_i` lakh rupees; a negative `p_i` is a loss. Its length is `l_i` kilometres.

Some flyovers make no sense alone. A rule `u v` says: if flyover `u` is built, then flyover `v` must be built too. The city may build any set of flyovers that keeps every rule, also none at all.

The state will add a grant of `x` lakh rupees for **every kilometre** that is built. The value of `x` is not decided yet, so the city asks about `q` different possibilities.

**For each possible grant `x`, find the largest total (all gains plus the whole grant) that some allowed set reaches.** Every question is on its own; the city may choose a new set for each.

Write the function `bestTotals(n, gain, km, rules, grants)` (in Python and C: `best_totals`) that returns the `q` answers.
