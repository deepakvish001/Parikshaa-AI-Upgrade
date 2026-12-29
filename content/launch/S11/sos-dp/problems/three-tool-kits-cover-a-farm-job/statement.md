There are `n` tool kits and `m` tools, numbered `0` to `m - 1`; bit `j` of `a[i]` is `1` when kit `i` holds tool `j`. Each of the `q` jobs is a number `r` of the tools it **needs**. **For every job, count the ways to pick exactly 3 different kits that cover it.**

- Three kits **cover** the job if every needed tool is in **at least one** of them.
- The order of picking does not matter.
- Kits with the same tools are still different kits.

Write the function `countTrios(m, a, r)` (in Python and C: `count_trios`) that returns the counts in the order of the jobs.
