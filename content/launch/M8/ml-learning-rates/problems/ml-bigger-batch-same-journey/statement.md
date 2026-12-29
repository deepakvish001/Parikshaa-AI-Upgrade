Carry a training plan written in **epochs** over to a new batch size, giving the new rate and the step counts.

The machine takes `batch` samples at a time. Gradients of `join` batches may be added before the weights change once; that change is a **step**. The effective batch is $B = \text{batch} \cdot \text{join}$.

**Rate.** With $B$ old and $B'$ new effective batch (full batches), the new rate is

$$\text{linear}: \ \text{rate} \cdot \frac{B'}{B} \qquad \text{root}: \ \text{rate} \cdot \sqrt{\frac{B'}{B}}$$

**Steps per epoch**, with the new sizes. Cut the samples into batches. A short batch left at the end is used with `keep` 1 and thrown away with `keep` 0. Every `join` batches make one step. If fewer than `join` are left at the end of the epoch, they still make **one last step**: nothing carries into the next epoch.

**Plan.** The warm-up lasts `warm` epochs, a whole or half number such as 2.5; in steps, round it **up**. The rate drops after each epoch count in `drops`; in steps that is the count times steps per epoch. The run has `epochs` epochs.

**Write `move_recipe(samples, epochs, rate, rule, keep, warm, drops, old, new)`.** `rule` is `"linear"` or `"root"`, `drops` a list of whole numbers (may be empty), `old` and `new` pairs `(batch, join)`. Return the new rate, the steps per epoch, the warm-up steps, the list of drops in steps, and the steps of the whole run. All but the rate are exact whole numbers.
