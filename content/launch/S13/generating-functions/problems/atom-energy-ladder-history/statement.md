**Count the histories of exactly `n` seconds in which an atom starts on energy level `s` and ends on level `e`, modulo `998244353`.** The levels are `1` (lowest) to `m` (highest), and the atom never leaves them.

In every second **exactly one** thing happens:

- it **stays** on level `i`, in `a_i` different ways;
- it goes **up** from level `i` to `i + 1`, in `u_i` ways (only for `i < m`);
- it goes **down** from level `i + 1` to `i`, in `d_i` ways (only for `i < m`).

If a number is `0`, that thing cannot happen.

A **history** is the list of what happened in each second and in which way. The atom may visit `s` and `e` any number of times in between.

Write `countHistories(n, s, e, stay, up, down)` (in Python and C: `count_histories`) that returns this number.
