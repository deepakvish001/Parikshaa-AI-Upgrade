One **epoch** is one walk through all the training rows. The rows are taken in batches of `size`, and every batch is one **step**. The training book holds one number for each step: the **mean** loss of the rows in that batch.

The last batch of an epoch may be shorter than the others. So the plain average of the batch means is not the mean loss of the epoch: a row in a short batch would count for more than its share.

**Write `epoch_book(n, size, keep_last, epochs, losses, step)`.**

- `n` is the number of rows. If `keep_last` is `True`, the rows left over at the end of an epoch make one last, shorter batch. If it is `False`, they are not used in that epoch.
- `losses` is a 1-D float array with the mean loss of every step, epoch after epoch.
- `step` is the number of one step, counted from 1 over the whole training.

Return three things:

1. the number of steps in one epoch;
2. an array of length `epochs`: for every epoch the mean loss over the rows **that were used** in it;
3. a pair `(epoch, batch)`: where the step `step` belongs. Both are counted from 1.
