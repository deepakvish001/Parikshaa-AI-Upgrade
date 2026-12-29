**For each of `q` nights, find twice the first minute at which the two walkers meet, or `-1` if they never do.** Twice the minute is always a whole number.

- There are `n` landings, numbered `1` to `n`, joined by `n - 1` corridors, so there is exactly one path without repeats between two landings. Landing `i` (`i ≥ 2`) has a corridor to landing `p_i`.
- Aman leaves landing `a` at minute `s` and walks the path to landing `b`. Bina leaves landing `c` at minute `t` and walks the path to landing `d`.
- Both take exactly **1 minute per corridor** and never stop or turn back.
- A walker can be seen only from the minute of leaving until the minute of arrival, both included.
- They **meet** when both are at the same point at the same time: at a landing, or **anywhere inside a corridor**.

Write `meetTimes(n, parent, q, a, b, s, c, d, t)` (in Python and C: `meet_times`) that returns the `q` answers. `parent[i]` is `p_i`, and night `j` is `a[j], b[j], s[j], c[j], d[j], t[j]`.
