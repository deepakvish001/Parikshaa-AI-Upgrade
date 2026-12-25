A dial with `m` marks has one hand. A jump `k` from `1` to `m` is called **full** if a hand that moves `k` marks at a time reaches every mark of the dial.

The clockmaker can **replace** a dial with `m` marks by a new dial that has as many marks as the old dial had full jumps. A dial with `1` mark stays at `1` mark, so it is never worth replacing.

A temple brings him a row of dials. He must make all of them have the same number of marks, using **as few replacements as possible** in total.

**For every temple, find that number of marks and the total number of replacements.**

Write the function `meetDials(groups)` (in Python and C: `meet_dials`) that returns, for each group, the pair `(marks, total)`.
