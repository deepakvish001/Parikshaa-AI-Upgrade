The police posts of a state form a tree. Post `1` is the headquarters, and every other post `i` reports to post `par_i`, which has a smaller number. A post to which nobody reports is a **border post**.

You choose a **command team**: a set of posts that contains the headquarters, and with every chosen post also the post it reports to. The team must contain **at least one border post**. Post `i` adds `a_i` solved cases and `b_i` officers to the team.

**Find the highest possible value of (total cases) / (total officers), as a fraction in lowest terms.**

Write the function `bestTeam(n, par, a, b)` (in Python and C: `best_team`) that returns the numerator and the denominator.
