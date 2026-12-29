**Print every team of exactly `k` players from players numbered `1` to `n`, then the number of teams.** Order inside a team does not matter: `3` with `1` is written once, as `1 3`.

Write each team in increasing order, and list the teams in dictionary order. For `n = 4`, `k = 2`:

1. 1 2
2. 1 3
3. 1 4
4. 2 3
5. 2 4
6. 3 4

One team per line, numbers separated by single spaces.

Write a recursive function `pickTeams(n, k, start, cur, lines)` (in Python and C: `pick_teams`; the starter shows the exact parameters). `cur` holds the players picked so far, and the next pick must be `start` or more. Try each next player `p` from `start` upwards: add `p`, call with `start = p + 1`, remove `p`. Never try a `p` that leaves too few players to fill the team. When `cur` has `k` players, add it to `lines` as one line. Return how many teams were listed.
