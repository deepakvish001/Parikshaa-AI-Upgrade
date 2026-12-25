A sky museum has `k` exhibits. Exhibit `j` (from `0`) is worth `w_j` marks. Each of the `n` visitors has a stamp card, written as one number `c_i`: bit `j` of `c_i` is `1` when the card has the stamp of exhibit `j`.

A quiz team is a pair of two different visitors. The team's **score** is the sum of the marks of the exhibits that **both** cards have stamped.

**Find the highest score of any team, and how many teams have that score.** Visitors with identical cards are still different visitors.

Write the function `bestTeams(n, k, w, c)` (in Python and C: `best_teams`) that returns the score and the number of teams.
