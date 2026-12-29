Count the positions where a gang may be in a shifted log, and find the smallest.

- The gang's badge numbers are `p_1, ..., p_m`; some may be equal.
- The `m` members entered one right after another, in **some unknown order**.
- The **same** whole number `d` (unknown, maybe negative or zero) was added to every gang badge in the log. Other people's entries are unchanged.
- The log shows `t_1, ..., t_n`.

The block `t_s, ..., t_{s+m-1}` may be the gang if for one `d` it is, in some order, exactly `p_1 + d, ..., p_m + d`, each value as many times as in the roster.

Write the function `hiddenRoster(m, n, p, t)` (in Python and C: `hidden_roster`). **Return the count of such starts `s` and the smallest one.**
