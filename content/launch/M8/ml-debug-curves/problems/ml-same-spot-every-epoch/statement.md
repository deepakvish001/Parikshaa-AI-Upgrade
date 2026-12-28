A model learns to name birds from their calls. The recordings are read in the **same order in every epoch**, and the loss jumps up again and again. Somewhere a few recordings are bad. A tool reads the loss log and says which ones.

**What `steady_spot(loss, n, b, w)` is meant to do.** `loss` holds $T$ losses, one a training step. There are `n` recordings, read `b` at a time from the first to the last. When `b` does not divide `n`, the last batch of an epoch is **shorter**; it is still a step. Then the next epoch starts again at recording 0. The log may stop in the middle of an epoch. Steps, slots and recordings are counted from 0.

1. The **slot** of a step is the place of its batch within its epoch.
2. The trend at step $s$ is the mean of the losses at the steps from $s - w$ to $s + w$, step $s$ included. Steps before the start or after the end of the log do not exist: the mean is over those that do.
3. The excess of step $s$ is its loss minus the trend there.
4. The score of a slot is the **median** of the excesses of all its steps (for an even number, the mean of the two middle ones).
5. The answer is the slot with the largest score. Scores closer than `1e-9` are equal, and then the smallest slot wins. Return `(slot, first, last, score)`, where `first` and `last` are the first and last recording of that slot's batch.

**What is seen.** On the lab's own test set, 600 recordings read 50 at a time over many epochs, the tool is right. On the bird set it names a different slot after every few epochs, and the score is close to 0 although the spikes are large. A colleague found one repair. Long logs are now right, but logs of only a few epochs still give wrong slots and wrong scores.

The program runs. **Find everything that is wrong and repair `steady_spot`.** Do not change the inputs. The rest of the program is right.
