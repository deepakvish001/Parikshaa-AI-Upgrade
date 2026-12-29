One model was tuned with 50 random trials and the old one with 5, and each shows only its best. Compare them fairly at the same budget of `b` trials.

**Write `fair_tuning(ours, base, again, top, b)`.** `ours` and `base` are 1-D float arrays (any lengths) of all trial scores, higher better. Imagine a side draws `b` of its recorded trials at random and reports the best; $E(b)$ is the exact average of that best over all draws:

- `again = 0`: `b` **different** trials, every set equally likely;
- `again = 1`: `b` draws one after another, any trial equally likely each time, so one may come **again**.

Equal scores are still two trials.

For budgets 1 to `top`, with gap $E_{ours}(b) - E_{base}(b)$: ours is **ahead** if the gap is more than `0.000001`, **behind** if less than `-0.000001`, else level. The order may change more than once.

**Return four values:** $E_{ours}(b)$, $E_{base}(b)$, the smallest budget from 1 to `top` where ours is ahead, and the smallest where it is behind (`0` if none). Do not change the inputs.
