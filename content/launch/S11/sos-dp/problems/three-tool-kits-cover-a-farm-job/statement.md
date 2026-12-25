A tractor owner has `n` tool kits. There are `m` tools in all, numbered `0` to `m - 1`. Kit `i` is a number `a[i]`: bit `j` is `1` when the kit holds tool `j`. Different kits may hold the same tools.

There are `q` farm jobs. A job is a number `r` of the tools it **needs**. The owner takes **exactly 3 different kits** on a job. The three kits **cover** the job if every needed tool is in **at least one** of them.

**For every job, count the ways to pick 3 kits that cover it.** The order of picking does not matter. Kits with the same tools are still different kits.

Write the function `countTrios(m, a, r)` (in Python and C: `count_trios`) that returns the counts in the order of the jobs.
