**Find the bug** in the small autograd engine in the starter. For `x * w + b` and long chains of `tanh` its slopes are right, but:

- `x * x` at `x = 5`: the engine gives `x` the slope 5. Raising `x` to 5.001 raises the result by about 0.01, so the slope must be 10.
- `m = x * w`, then `m * m`, at `x = 3`, `w = 2`: the engine gives `x` the slope 12. The right one is 24.

An `Entry` keeps `value`, `slope`, `parents` and `push`. `slope` is how fast the final result changes when this entry changes; it is 0.0 at first. `push()` passes the entry's slope on to its parents. `root.settle()` sets the slope of `root` to 1 and must then fill in the slope of every entry that `root` was made from.

**Repair the class `Entry`** so that `settle` gives the right slopes on every tape (a list of operations). The values are already right. You may rewrite any part of the class, but keep the names. One change may fix the first report and leave another tape wrong, so test tapes of your own too. A chain can be 5000 entries long.

The program around the class replays a tape, one operation a line, numbered from 0, calls `settle()` once on the last line and prints its value and the slopes of all leaves.
