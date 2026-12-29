Compute the true mean loss of each epoch from the per-step batch means.

One **epoch** is one walk through all the training rows, in batches of `size`; every batch is one **step**. You are given the **mean** loss of each step. The last batch of an epoch may be shorter, so a plain average of the batch means is wrong.

**Write `epoch_book(n, size, keep_last, epochs, losses, step)`.**

- `n` is the number of rows. If `keep_last` is `True`, the rows left over at the end of an epoch make one last, shorter batch. If `False`, they are not used in that epoch.
- `losses` is a 1-D float array with the mean loss of every step, epoch after epoch.
- `step` is the number of one step, counted from 1 over the whole training.

**Return** three things:

1. the number of steps in one epoch;
2. an array of length `epochs`: for every epoch the mean loss over the rows **that were used** in it;
3. a pair `(epoch, batch)` saying where step `step` belongs. Both are counted from 1.
