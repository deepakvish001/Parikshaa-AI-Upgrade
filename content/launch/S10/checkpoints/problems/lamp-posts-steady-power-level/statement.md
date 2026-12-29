For each question, find the smallest level at which posts `a` and `c` are in one group and that group is lit.

- There are `n` posts. Post `i` has power balance `b[i]` (positive: spare power; negative: it needs more).
- There are `m` cables. Cable `j` joins `u` and `v` with rating `w`.
- At level `x`, **every** cable with `w ≤ x` is on. Posts joined by on cables, directly or through others, form a **group** and share power.
- A group is **lit** if its balances sum to `0` or more. A higher level can add needy posts, so a lit group may stop being lit.

There are `q` separate questions `a c`. **For each, find the smallest level `x ≥ 0` with `a` and `c` in one lit group, or `-1` if none.**

Write the function `firstLevels(b, cables, asks)` (in Python and C: `first_levels`) that returns the `q` answers in order.
