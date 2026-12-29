For each group of dials, make all of them have the same number of marks with the fewest replacements.

- A dial has `m` marks. A jump `k` from `1` to `m` is **full** if a hand moving `k` marks at a time reaches every mark.
- A dial with `m` marks can be **replaced** by one with as many marks as the old dial had full jumps.
- A dial with `1` mark stays at `1`, so it is never worth replacing.

All dials of a group (a temple) must end with the same number of marks, using **as few replacements as possible** in total.

**For every group, find that number of marks and the total number of replacements.**

Write the function `meetDials(groups)` (in Python and C: `meet_dials`) that returns, for each group, the pair `(marks, total)`.
