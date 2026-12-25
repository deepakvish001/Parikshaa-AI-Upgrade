The server-room team at an office will drain a row of `n` servers for an upgrade. Server `i` has `m[i]` GB of memory. The team cuts the row into **batches**: each batch is a run of neighbouring servers, and every server is in exactly one batch.

A batch is **safe** when all three rules hold:

- it has at least `L` and at most `K` servers;
- its first (leftmost) server has **strictly more** memory than every other server of the batch;
- its last (rightmost) server has **strictly less** memory than every other server of the batch.

A batch of one server follows the last two rules on its own. **Count the ways to cut the whole row into safe batches**, modulo `1000000007`. Two ways differ when some cut is at a different place.

Write the function `drainPlans(m, L, K)` (in Python and C: `drain_plans`) that returns this count.
