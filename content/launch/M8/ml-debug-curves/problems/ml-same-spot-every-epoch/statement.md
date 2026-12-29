**Find the bugs** in a tool that reads a loss log and says which batch keeps causing a spike. Recordings are read in the **same order every epoch**.

**`steady_spot(loss, n, b, w)` should work like this.** `loss` holds $T$ losses, one per training step. There are `n` recordings, read `b` at a time from first to last. When `b` does not divide `n`, the last batch of an epoch is **shorter**; it is still a step. The next epoch starts again at recording 0. The log may stop mid-epoch. Steps, slots and recordings are counted from 0.

1. The **slot** of a step is the place of its batch within its epoch.
2. The trend at step $s$ is the mean of the losses at steps $s - w$ to $s + w$, $s$ included. Steps outside the log do not exist: average those that do.
3. The excess of step $s$ is its loss minus the trend there.
4. A slot's score is the **median** of the excesses of all its steps (for an even count, the mean of the two middle ones).
5. The answer is the slot with the largest score. Scores closer than `1e-9` are equal; then the smallest slot wins. Return `(slot, first, last, score)`, with `first` and `last` the first and last recording of that batch.

**What is seen.** With 600 recordings read 50 at a time over many epochs, the tool is right. On another set it names a different slot after every few epochs, with a score near 0 although the spikes are large. One repair made long logs right, but short logs still give wrong slots and scores.

**Find everything that is wrong and repair `steady_spot`.** Do not change the inputs. The rest of the program is right.
