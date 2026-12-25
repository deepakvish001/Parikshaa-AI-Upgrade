A printing press has `n` jobs in a queue. The owner cuts the queue into **batches**. A batch is a group of neighbouring jobs, and every job goes into exactly one batch. The order does not change.

- The **first** job of a batch sets up the plates. If it is job `i`, the batch must have **at least** `a[i]` jobs.
- The **last** job of a batch fills the drying rack. If it is job `i`, the batch can have **at most** `b[i]` jobs.

The other jobs of a batch add no rule.

**Count the ways to cut the queue so that every batch obeys both rules.** Print the count modulo `1000000007`.

Write the function `countBatchings(n, a, b)` (in Python and C: `count_batchings`) that returns this count.
