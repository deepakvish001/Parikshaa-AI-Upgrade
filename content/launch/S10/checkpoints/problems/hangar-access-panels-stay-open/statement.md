Order the checks so that the total cost of open panels is as small as possible.

- There are `n` checks. One engineer does them one at a time without breaks. Check `i` takes `d[i]` minutes.
- There are `m` panels. Panel `j` must be open for a given set of checks. It opens just before the **first** of them and closes right after the **last**. In between it **stays open**, also during other checks.
- Every open minute of panel `j` costs `weight[j]` units. Opening and closing take no time.

**Find the smallest total cost over all panels.**

Write the function `openCost(d, weight, checks)` (in Python and C: `open_cost`), where `checks[j]` lists the checks that need panel `j`, numbered from `1`.
