**Write `awards(runs)`.** `runs` is a 2D integer NumPy array of shape `(n, m)`: row `i` holds the runs of batter `i`, one column per match. Batters are numbered from `1`, listed from senior to junior. Return a pair: an array of `m` batter numbers (the award winner of each match), and the number of the best match (from `1`).

- The **award** of a match goes to its top scorer; if several share the top score, the **largest batter number** gets it.
- The **best match** has the highest single score; if several reach it, take the **earliest**.
