Descent does not know by itself when to stop. Our trainer wrote down a long run: for each step `0, 1, 2, ...` the loss and the slopes of all weights at that moment. Step `0` is the start, before any move. Now we ask: with three stopping rules switched on, **where would the run have stopped, and because of which rule?**

At step $i$, the rules are:

- `slope`: the length of the slope vector is **below** `tol_slope`. The length is $\|g\| = \sqrt{g_1^2 + g_2^2 + \dots}$.
- `progress`: the last `patience` changes of the loss, up to and including the change from step $i-1$ to step $i$, were all **small**. A change is small when the loss fell by less than `tol_gain` or stayed the same. A loss that **rose** is not a small change.
- `limit`: $i$ equals `cap`, the largest number of steps allowed.

The rules are checked at every step from step `0` on. The run stops at the first step where at least one rule holds. If several hold at that same step, name the one that comes first in the list above.

**Write `why_stop(loss, slopes, tol_slope, tol_gain, patience, cap)`.** `loss` is a 1-D float array of length `m`, and `slopes` has shape `(m, d)`, one row for each step. Return the name of the rule and the step number. The record always reaches step `cap`, so there is always an answer.

The program around your function reads the cases and prints the results.
