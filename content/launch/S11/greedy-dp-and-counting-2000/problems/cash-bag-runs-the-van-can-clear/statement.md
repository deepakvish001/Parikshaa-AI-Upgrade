A bank has `n` cash bags in a row. Bag `i` weighs `w[i]` grams. A cash van takes bags from the branch in **trips**. One trip carries one bag or two bags, and the total weight of a trip is at most `C`.

The manager wants to send a **run**: a non-empty block of neighbouring bags. The bags of the run may be put into trips in any way, neighbours or not.

**Count the runs that can be cleared in at most `K` trips.**

Write the function `countRuns(C, K, w)` (in Python and C: `count_runs`).
