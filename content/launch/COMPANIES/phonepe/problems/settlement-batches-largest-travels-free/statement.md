A payment system must send `n` payment records to the bank. They are already in time order, and record `i` has size `a[i]`.

The records are cut into at most `k` **batches**. A batch is a group of neighbouring records, and every record is in exactly one batch. In each batch, **the two largest records travel on a free priority lane**. The **load** of a batch is the total size of all its other records. A batch of one or two records therefore has load 0. Only two records are free even when more of them share the largest size.

**Cut the records so that the heaviest load among all batches is as small as possible, and return that load.**

Write the function `smallestHeaviest(a, k)` (in Python and C: `smallest_heaviest`).
