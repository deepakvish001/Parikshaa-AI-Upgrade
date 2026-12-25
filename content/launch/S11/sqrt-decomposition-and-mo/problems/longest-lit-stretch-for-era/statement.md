A coin museum has `n` trays in a row, and tray `i` holds a coin of year `year[i]`.

An **era** is a range of years from `x` to `y`, both included. When the guide talks about an era, a lamp lights up over every tray whose coin belongs to it, and all other trays stay dark.

**For each of the `q` eras, find the length of the longest stretch of neighbouring lit trays.** Print `0` when no tray is lit.

Note that an era is a range of **years**, not of trays. Each question is on its own.

Write the function `longestStretches(year, eras)` (in Python and C: `longest_stretches`) that returns the answers in order.
