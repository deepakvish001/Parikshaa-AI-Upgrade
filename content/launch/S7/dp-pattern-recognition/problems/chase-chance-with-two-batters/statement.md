Two last batters, A and B, need `runs` runs in `balls` balls. Batter A faces the first ball. Each ball by a batter has one of five results, with the batter's own chances in percent: **no run, 1 run, 2 runs, 4 runs, out**.

After a ball with 1 run, the other batter faces the next ball. **After every 6th ball of the chase the strike also changes.** If both happen on one ball, the two changes cancel. When a batter is out, the match is over, because nobody else is left.

**Find the chance that they score at least `runs` runs.**

Write the function `winChance(balls, runs, a, b)` (in Python and C: `win_chance`), where `a` and `b` hold the five percents.
