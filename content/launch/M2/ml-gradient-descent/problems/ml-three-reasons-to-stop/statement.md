Given a record of loss and slopes per step, say at which step training stops and by which rule.

The record holds steps `0, 1, 2, ...`. Step `0` is the start. At step $i$ the rules are:

- `slope`: the slope vector's length $\|g\| = \sqrt{g_1^2 + g_2^2 + \dots}$ is **below** `tol_slope`.
- `progress`: the last `patience` changes of the loss, up to the change from step $i-1$ to $i$, were all **small**. A change is small when the loss fell by less than `tol_gain` or stayed the same. A loss that **rose** is not small.
- `limit`: $i$ equals `cap`, the most steps allowed.

Check every step from `0` on. Stop at the first step where at least one rule holds. If several hold, name the one first in the list above.

**Write `why_stop(loss, slopes, tol_slope, tol_gain, patience, cap)`.** `loss` is a 1-D float array of length `m`; `slopes` has shape `(m, d)`, one row per step.

**Return the rule name and the step number.** The record always reaches step `cap`, so there is always an answer. The surrounding program reads the cases and prints the results.
