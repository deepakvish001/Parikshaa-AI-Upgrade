Count the ways to cut a queue of `n` jobs into batches that obey both rules.

A batch is a group of neighbouring jobs, every job is in exactly one batch, and the order does not change.

- If job `i` is the **first** of a batch, the batch must have **at least** `a[i]` jobs.
- If job `i` is the **last** of a batch, the batch can have **at most** `b[i]` jobs.

The other jobs add no rule.

**Count the ways to cut the queue so that every batch obeys both rules**, modulo `1000000007`.

Write the function `countBatchings(n, a, b)` (in Python and C: `count_batchings`) that returns this count.
