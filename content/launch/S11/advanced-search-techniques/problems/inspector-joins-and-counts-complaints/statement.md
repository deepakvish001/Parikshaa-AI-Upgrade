A city has `n` police beats in a row. Complaints arrive over `m` days. On day `d`, **every beat from `x_d` to `y_d` gets `w_d` new complaints**.

There are `q` inspectors. Inspector `j` looks after beats `l_j` to `r_j`, joins on the morning of day `s_j`, and counts complaints only from day `s_j` onwards. He files his report on the first day at whose end his count, over all his beats, is at least `need_j`.

**For every inspector, find that day, or `-1` if his count never reaches `need_j`.** Inspectors do not affect each other.

Write the function `reachDays(n, events, inspectors)` (in Python and C: `reach_days`) that returns the days.
