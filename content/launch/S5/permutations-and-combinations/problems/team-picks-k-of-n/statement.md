Coach Dhillon runs the cricket nets at Green Valley School. Today `n` players have come, and each one wears a bib with a number from `1` to `n`. For a practice match he needs a team of exactly `k` players. Before he picks, he wants to see **every** possible team.

A team is a group: the order inside it does not matter. So the team of players `3` and `1` is the same as the team of players `1` and `3`, and it is written once, as `1 3`.

**The order.** Write every team with its numbers in increasing order. Then list the teams in dictionary order: a team with a smaller first number comes first; if the first numbers are equal, the smaller second number decides; and so on. For `n = 4` and `k = 2` the teams are:

1. 1 2
2. 1 3
3. 1 4
4. 2 3
5. 2 4
6. 3 4

**Print every team of `k` players in this order, one per line, the numbers separated by single spaces. Then print the number of teams.**

Write it as a recursive function `pickTeams(n, k, start, cur, lines)` (in Python and C: `pick_teams`; the starter shows the exact parameters in your language). `cur` holds the players picked so far, in increasing order, and the next pick must be `start` or more. The function tries every possible next player `p` from `start` upwards: it adds `p` to `cur`, calls itself with `start = p + 1`, and removes `p` again. It never tries a `p` that leaves too few players after it to fill the team. When `cur` has `k` players, it adds `cur` to `lines` as one line. It returns how many teams it listed.
