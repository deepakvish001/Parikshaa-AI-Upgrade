There are `n` students (`n` even), and student `i` (from 0) has strength `r[i]`. Split them into **two teams of exactly `n / 2` each**; a team's strength is the sum of its ratings.

**Print the smallest possible difference `|strength of team A - strength of team B|`, and the number of splits that reach it.**

The teams have no names, so swapping sides is the **same split**, counted once. Splits differ when some two students are together in one and apart in the other, even with equal ratings. To count once, always put `r[0]` in team A.

Write `splitTeams(r)` (in Python and C: `split_teams`) that returns both numbers. Place students one by one with a pick/not-pick recursion, keep each team's size, and **prune**: once a team has `n / 2`, everyone left joins the other.
