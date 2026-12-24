A speaker app has volume levels `0` to `M`. It is at level `s` and you want level `t`. There are three buttons:

- **Up** adds `a`. If the result is above `M`, the level becomes `M`.
- **Down** subtracts `b`. If the result is below `0`, the level becomes `0`.
- **Half** changes level `v` to `v / 2`, rounded down.

Some `c` levels are **broken**: the app freezes on them, so you must never press a button that lands on a broken level. Level `s` is not broken.

**Find the fewest button presses to reach level `t`**, or `-1` if it cannot be reached.

Write the function `fewestPresses(M, s, t, a, b, broken)` (in Python and C: `fewest_presses`) that returns this number.
