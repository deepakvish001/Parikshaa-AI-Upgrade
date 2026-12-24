Water pipes are fixed on the wall of a pump house. The first joint is at spot `0` of the floor. From every joint at most two pipes go down. A **left** pipe is short: it ends **1 spot to the left** of its joint. A **right** pipe is long: it ends **2 spots to the right**. Every pipe ends at a joint that is one level lower.

All joints leak. A drop falls straight down, so on one spot of the floor you only notice the water of the **lowest** joint above it. If two or more joints are equally low on the same spot, you notice the one with the **smallest number**.

**Going from the leftmost spot to the rightmost, list the numbers of the joints that are noticed.** Spots with no joint above them are skipped.

Write the function `dripMap(root)` (in Python and C: `drip_map`) that returns the numbers as a list.
