**Print the corner numbers in the order a sweeper sweeps them.**

- The lanes start at the chowk. From every corner at most two lanes go on, a left one and a right one.
- Corners the same number of lanes from the chowk form one **row**, with left branches before right branches.
- The sweeper does one row after another, starting at the chowk. Row 1 (just after the chowk) is swept from **right to left**, row 2 from left to right, row 3 from right to left, and so on, switching every row.

Write `sweepOrder(root)` (in Python and C: `sweep_order`) that returns them as one list.
