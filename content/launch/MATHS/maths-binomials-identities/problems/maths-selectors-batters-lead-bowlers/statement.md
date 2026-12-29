**For each question `(a, b, d)`, find two numbers modulo `1000000007`: the number of squads, and the number of caps given out over all of them.**

A school has `a` batters and `b` bowlers, all different people. A squad is any set of them (it may be empty) in which **the number of batters minus the number of bowlers is exactly `d`**. `d` may be negative. One cap is given to every batter of every possible squad.

There are `q` questions. `C(n, r)` is the number of ways to choose `r` people out of `n`. Write the function `squadCounts(queries)` (in Python and C: `squad_counts`) that returns a pair for each question, in order.
