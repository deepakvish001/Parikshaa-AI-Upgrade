`n` records are in time order and record `i` has size `a[i]`. Cut them into at most `k` **batches** of neighbouring records, every record in exactly one batch. **Make the heaviest load among all batches as small as possible, and return that load.**

- In each batch, **the two largest records are free**.
- The **load** of a batch is the total size of all its other records, so a batch of one or two records has load 0.
- Only two records are free even when more of them share the largest size.

Write the function `smallestHeaviest(a, k)` (in Python and C: `smallest_heaviest`).
