The hangar has a fuel tank that holds at most `C` litres, and a plan of `n` steps. Step `i` is a number `d[i]`:

- if `d[i] ≥ 0`, pour `d[i]` litres in; whatever does not fit **spills on the floor**;
- if `d[i] < 0`, draw `-d[i]` litres out; if the tank has less, draw only what is there.

You must handle `q` operations of two kinds:

- `1 i v`: from now on step `i` is `v`;
- `2 l r x`: the tank holds `x` litres, and steps `l` to `r` are carried out in order.

**For every operation of kind 2, find the litres left in the tank at the end and the total litres spilled.** Such a question does not change the plan.

Write the function `tankLog(C, d, ops)` (in Python and C: `tank_log`) that returns one pair `(level, spilled)` for every operation of kind 2.
