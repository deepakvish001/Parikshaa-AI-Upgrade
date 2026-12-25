A payment system must send `n` payment records to the bank. They are already in time order, and record `i` has size `a[i]`.

The records are cut into at most `k` **batches**. A batch is a group of neighbouring records, and every record is in exactly one batch. In each batch, **the one largest record travels on a free priority lane**. The **load** of a batch is the total size of all its other records. If the largest size appears more than once in a batch, only one of those records is free.

**Cut the records so that the heaviest load among all batches is as small as possible, and return that load.**

Write the function `smallestHeaviest(a, k)` (in Python and C: `smallest_heaviest`).
