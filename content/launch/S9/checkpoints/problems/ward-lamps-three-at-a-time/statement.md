**Count the stretches of lamps that can be made to match the target.**

- There are `n` beds in a row, each with a lamp that is on (`1`) or off (`0`). String `s` shows the lamps now, and `t` shows how they are wanted.
- One press flips **three neighbouring lamps at once**.
- For a stretch `l, l+1, ..., r`, the switch may be pressed any number of times, but all three lamps of every press must be inside the stretch.
- A stretch is **fixable** if its lamps can be made exactly as in `t`.
- Each stretch is checked on its own, starting from `s`.

Write the function `countStretches(s, t)` (in Python and C: `count_stretches`) that returns the count.
