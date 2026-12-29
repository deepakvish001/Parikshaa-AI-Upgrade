**For each of `q` grants `x`, find the largest total (all gains plus the whole grant) that an allowed set of flyovers reaches.** There are `n` proposals. Flyover `i` brings a net gain of `p_i` lakh rupees (negative is a loss) and is `l_i` kilometres long.

A rule `u v` says: if flyover `u` is built, `v` must be built too. Any set keeping every rule may be built, also none.

The grant adds `x` lakh rupees for **every kilometre** built. Every question is separate, with a new set each time.

Write `bestTotals(n, gain, km, rules, grants)` (in Python and C: `best_totals`) that returns the `q` answers.
