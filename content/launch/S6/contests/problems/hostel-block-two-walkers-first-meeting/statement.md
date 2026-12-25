A hostel block has `n` landings, numbered `1` to `n`, joined by `n - 1` corridors. You can walk from any landing to any other, so there is exactly one path without repeats between two landings. Landing `i` (`i ≥ 2`) has a corridor to landing `p_i`.

Each of `q` nights is a separate question. Aman leaves his room at landing `a` at minute `s` and walks the path to landing `b`. Bina leaves her room at landing `c` at minute `t` and walks the path to landing `d`. Both take exactly **1 minute per corridor** and never stop or turn back.

A walker can be seen only from the minute he or she leaves until the minute of arrival, both included. Before and after that, they are inside a room. They **meet** when both are at the same point at the same time: at a landing, or **anywhere inside a corridor**.

**For every night, find twice the first minute at which they meet, or `-1` if they never do.** Twice the minute is always a whole number.

Write the function `meetTimes(n, parent, q, a, b, s, c, d, t)` (in Python and C: `meet_times`) that returns the `q` answers. `parent[i]` is `p_i`, and night `j` is `a[j], b[j], s[j], c[j], d[j], t[j]`.
