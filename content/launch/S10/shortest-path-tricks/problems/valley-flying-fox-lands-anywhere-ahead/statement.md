There are `n` stations in a row, numbered `1` to `n`. You start at station `1` at minute `0`. **For every station, find the earliest minute at which you can be there**, or `-1` if you can never reach it.

You can move in two ways:

- **Walk.** Between stations `i` and `i + 1` there may be a footpath that takes `walk_i` minutes, in both directions. `walk_i = -1` means there is no footpath. `walk_n` is always `-1`.
- **Flying fox** (a rope slide). At station `i` you can take the slide of that station. It takes `cost_i` minutes (waiting included), and you may get off at **any one** station `j` with `low_i ≤ j ≤ high_i`. It does not work the other way, and station `i` itself need not be inside the range.

Write the function `arrivalTimes(n, walk, cost, low, high)` (in Python and C: `arrival_times`) that returns these `n` times.
