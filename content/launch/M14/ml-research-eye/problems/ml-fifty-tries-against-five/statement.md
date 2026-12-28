A lab reports that its new crop model beats the old one. But the new model was tuned with 50 random trials and the old one with 5, and each side shows only its best trial. More tries give a better best, even for a worse model.

All trial scores were kept: `ours` and `base` (higher is better). To compare fairly, give both the **same budget** of `b` trials. Imagine that a side draws `b` of its recorded trials at random and reports the best of them. $E(b)$ is the exact average of that best over all possible draws. There are two ways to draw:

- `again = 0`: `b` **different** recorded trials, every set of `b` trials equally likely;
- `again = 1`: `b` draws one after another, each time any recorded trial with equal chance, so a trial may come **again**.

Equal scores of two trials are still two trials.

For budgets from 1 to `top` look at the gap $E_{ours}(b) - E_{base}(b)$. Ours is **ahead** if the gap is more than `0.000001`, **behind** if it is less than `-0.000001`, and level otherwise. The order may change more than once.

**Write `fair_tuning(ours, base, again, top, b)`.** `ours` and `base` are 1-D float arrays of any two lengths. Return four values: $E_{ours}(b)$, $E_{base}(b)$, the smallest budget from 1 to `top` at which ours is ahead, and the smallest at which it is behind; use `0` where there is none. Do not change the inputs.
