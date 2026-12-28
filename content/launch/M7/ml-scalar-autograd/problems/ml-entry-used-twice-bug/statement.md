**Find the bug.** A friend wrote the small engine in the starter and showed that it works: for `x * w + b` every slope was right, and long chains of `tanh` were right too. Then the pottery class used it for real, and two reports came in:

- `x * x` at `x = 5`: the engine gives `x` the slope 5. Raising `x` to 5.001 raises the result by about 0.01, so the slope must be 10.
- `m = x * w`, then `m * m`, at `x = 3`, `w = 2`: the engine gives `x` the slope 12. The right one is 24.

An `Entry` keeps `value`, `slope`, `parents` and `push`. `slope` is how fast the final result changes when this entry changes; it is 0.0 at first. `push()` passes the entry's slope on to its parents. `root.settle()` sets the slope of `root` to 1 and must then fill in the slope of every entry that `root` was made from.

**Repair the class `Entry`** so that `settle` gives the right slopes on every tape. The values are right already. You may rewrite any part of the class, but keep the names. One change may repair the first report and leave another tape wrong, so test an entry in the **middle** that is used twice as well. A chain can be 5000 entries long.

The program around the class replays a tape, one operation a line, numbered from 0, calls `settle()` once on the last line and prints its value and the slopes of all leaves.
