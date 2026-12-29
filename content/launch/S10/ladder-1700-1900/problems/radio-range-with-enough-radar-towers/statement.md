For each question, find the smallest radio range that puts two towers in one group with enough radars.

There are `n` towers, some with a radar, and `m` possible radio links. Link `i` joins towers `u` and `v`, which are `d` kilometres apart.

With range `R`, every link with `d ≤ R` works. Towers that can reach each other through working links, directly or through others, form one **group**.

**For each question `u v k`, return the smallest `R ≥ 0` for which `u` and `v` are in one group and that group has at least `k` radar towers**, or `-1` if no range is enough.

Write the function `smallestRange(n, radar, links, queries)` (in Python and C: `smallest_range`) that returns one answer for each question.
