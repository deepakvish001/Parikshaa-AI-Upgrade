A hostel cricket league has `n` batters, numbered `1` to `n`, and `m` matches. Row `i` of the score table holds the runs of batter `i`, one column per match.

- In every match the **award** goes to the top scorer. Batters are listed from senior to junior, and if several share the top score, the **most junior** one (the largest number) gets it.
- The **best match** of the league is the match with the highest single score. If several matches reach it, take the **earliest** one.

**Write `awards(runs)`.** `runs` is a 2D integer NumPy array of shape `(n, m)`. Return a pair: an array of `m` batter numbers (from `1`), and the number of the best match (from `1`).
