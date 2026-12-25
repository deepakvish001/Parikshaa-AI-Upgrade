A sweet stall has a Diwali lamp board with `r` rows and `c` columns. Every lamp has its own button. Pressing a button flips that lamp and the lamps that share a side with it (up, down, left, right): a lit lamp goes off, and a dark lamp lights up.

**Find the fewest button presses that turn every lamp off.** If no sequence of presses can do it, the answer is `-1`.

Write the function `fewestPresses(grid)` (in Python and C: `fewest_presses`). `grid` holds `r` strings of length `c`, where `1` is a lit lamp and `0` is a dark one.
