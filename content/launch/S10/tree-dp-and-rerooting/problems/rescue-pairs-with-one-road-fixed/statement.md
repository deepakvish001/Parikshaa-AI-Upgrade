There are `n` villages joined by `n - 1` roads, and you can go from any village to any other. A team is made of the **two villages at the ends of one road**, and **a village can be in at most one team**. A team built on road `i` has strength `w[i]`. Some villages may stay without a team.

**For every road `i`, find the largest total strength of all teams when road `i` must be one of the teams.** Each road is asked on its own.

Write the function `bestWithRoad(n, u, v, w)` (in Python and C: `best_with_road`) that returns the `n - 1` answers in the order of the roads.
