For each query, find the fuel left and the total spilled after running a range of steps.

- A tank holds at most `C` litres. There is a plan of `n` steps `d[i]`.
  - `d[i] ≥ 0`: pour in `d[i]` litres; what does not fit **spills**.
  - `d[i] < 0`: draw out `-d[i]` litres, or all there is if less.
- There are `q` operations:
  - `1 i v`: step `i` becomes `v`;
  - `2 l r x`: the tank holds `x` litres, then steps `l` to `r` run in order.

**For every operation of kind 2, find the final litres and the total spilled.** It does not change the plan.

Write the function `tankLog(C, d, ops)` (in Python and C: `tank_log`) that returns one pair `(level, spilled)` for every operation of kind 2.
