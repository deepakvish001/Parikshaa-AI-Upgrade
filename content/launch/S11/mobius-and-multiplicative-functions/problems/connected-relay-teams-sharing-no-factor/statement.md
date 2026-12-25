A radio network has `n` relay stations joined by `n - 1` cables, so there is exactly one route between any two stations. Station `i` has a **code** `a_i`.

A **team** is a non empty set of stations that stays connected using only cables between its own members. **Count the teams whose codes have greatest common divisor exactly `1`, modulo `1000000007`.** A team of one station has the gcd equal to its code. If there is no such team, the answer is `0`.

Write the function `countTeams(n, codes, cables)` (in Python and C: `count_teams`).
