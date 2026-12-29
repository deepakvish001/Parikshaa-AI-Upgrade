A team has `n` players. For player `i` you know `d[i]` and the numbers `w[0], w[1], …, w[d[i]]`: there are `w[r]` different ways in which that player scores exactly `r` runs.

**Exactly one** player is named captain, and the captain's runs are **counted twice**. A result is the choice of captain together with one way of scoring for every player; its **total** is the sum of the counted runs.

**For every total from `0` to `S + M`, count the results with that total, modulo** `998244353`. `S` is the sum of all `d[i]` and `M` is the largest `d[i]`.

Write the function `captainTotals(players)` (in Python: `captain_totals`) that gets each player's list `w` and returns the `S+M+1` counts. In C it is `captain_totals(n, d, w, out)`, where `w[i]` is player `i`'s list and `out` has `S+M+1` places.
