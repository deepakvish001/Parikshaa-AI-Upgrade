A chemist keeps one atom in a trap and hits it with light. The atom has `m` energy levels, `1` (lowest) to `m` (highest). In every second **exactly one** thing happens to the atom:

- it **stays** on its level `i`; this can happen in `a_i` different ways;
- it goes **up** from level `i` to level `i + 1`; this can happen in `u_i` different ways (only for `i < m`);
- it goes **down** from level `i + 1` to level `i`; this can happen in `d_i` different ways (only for `i < m`).

If a number is `0`, that thing cannot happen. The atom never leaves the levels `1` to `m`.

A **history** of `n` seconds is the list of what happened in each second and in which way. **Count the histories of exactly `n` seconds that start on level `s` and end on level `e`, modulo `998244353`.** The atom may visit `s` and `e` any number of times in between.

Write the function `countHistories(n, s, e, stay, up, down)` (in Python and C: `count_histories`) that returns this number.
