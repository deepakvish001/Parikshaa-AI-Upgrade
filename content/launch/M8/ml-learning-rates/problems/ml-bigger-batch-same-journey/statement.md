A training recipe worked well on a small machine. Now it moves to a bigger one, with bigger batches. The plan is written in **epochs**, one epoch being one pass over all samples, but the program counts **steps**. Do the sum that carries the recipe over.

**Joining.** The machine takes `batch` samples at a time. To save memory, the gradients of `join` batches may be added up before the weights change once. That one change is a **step**. The effective batch of a step is $B = \text{batch} \cdot \text{join}$.

**Rate.** With $B$ the old and $B'$ the new effective batch, both taken from full batches, the new rate is

$$\text{linear}: \ \text{rate} \cdot \frac{B'}{B} \qquad \text{root}: \ \text{rate} \cdot \sqrt{\frac{B'}{B}}$$

**Steps per epoch**, with the new sizes. Cut the samples into batches. If they do not divide evenly, a short batch is left at the end: with `keep` 1 it is used, with `keep` 0 it is thrown away. Then every `join` batches make one step. If fewer than `join` batches are left at the end of the epoch, they still make **one last step**: nothing is carried into the next epoch.

**Plan.** The warm-up lasts `warm` epochs, a whole or a half number such as 2.5. In steps, round it **up**. The rate is dropped after each epoch count in `drops`; in steps, that is the count times the steps per epoch. The whole run has `epochs` epochs.

**Write `move_recipe(samples, epochs, rate, rule, keep, warm, drops, old, new)`.** `rule` is `"linear"` or `"root"`, `drops` is a list of whole numbers and can be empty, `old` and `new` are pairs `(batch, join)`. Return the new rate, the steps per epoch, the warm-up steps, a list of the drops in steps, and the steps of the whole run. All but the rate are exact whole numbers.

The program around your function reads the cases and prints the results.
