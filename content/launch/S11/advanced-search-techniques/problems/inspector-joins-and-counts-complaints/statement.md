`n` police beats stand in a row, and complaints arrive over `m` days. On day `d`, **every beat from `x_d` to `y_d` gets `w_d` new complaints**.

There are `q` inspectors. Inspector `j` looks after beats `l_j` to `r_j`, joins on the morning of day `s_j`, and counts complaints only from day `s_j` onwards.

**For every inspector, find the first day at whose end the count, over all their beats, is at least `need_j`. Give `-1` if it never reaches `need_j`.** Inspectors do not affect each other.

Write the function `reachDays(n, events, inspectors)` (in Python and C: `reach_days`) that returns the days.
