There are `n` control towers, and some of them have a radar. There are `m` possible radio links. Link `i` joins towers `u` and `v`, which are `d` kilometres apart.

With radio range `R`, every link with `d ≤ R` works. The towers that can talk to each other through working links, directly or through other towers, form one **group**.

**For each question `u v k`, find the smallest range `R ≥ 0` for which towers `u` and `v` are in one group and that group has at least `k` radar towers.** If no range is enough, the answer is `-1`.

Write the function `smallestRange(n, radar, links, queries)` (in Python and C: `smallest_range`) that returns one answer for each question.
