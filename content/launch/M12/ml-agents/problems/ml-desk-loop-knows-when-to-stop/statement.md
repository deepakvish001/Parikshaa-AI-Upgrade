A helper at the travel desk works in a loop: call a tool, read the result, call the next tool. One day it went round for hours. Now the desk wants four limits, and it has the log of one long trip to try them on.

The log has `n` steps. Step $i$ (from 0) has a call number `calls[i]` (the same number means the same tool with the same arguments), a time `secs[i]` and a price `cost[i]`. A setting is four numbers: `S` steps, `T` seconds, `M` rupees and `R` repeats. The desk replays the log from step 0. Before each step it asks these questions **in this order** and stops at the first yes:

1. Are all `n` steps done? The reason is `done`.
2. Are `S` steps already done? `steps`.
3. Is the time used already equal to `T`? `time`.
4. Would the money spent, with this step's price, be more than `M`? `money`.
5. Among this step and the `window - 1` steps before it (fewer at the start), does this step's call appear more than `R` times? `same`.

If no answer is yes, the step starts and its price is paid. If it would end later than `T` seconds after the start of the trip, it is cut off at `T`: the reason is `time`, the time used is `T`, the price **stays paid**, and the step does **not** count as done. Otherwise it is done and the loop goes on.

**Write `replay(calls, secs, cost, window, limits)`.** `limits` is an integer array of shape `(q, 4)` with a row `S, T, M, R` for each setting. Return two things: a list of `q` reasons, and an integer array of shape `(q, 3)` with the steps done, the time used and the money spent. Every setting starts afresh on the same log. Do not change the inputs.

There can be 12,000 settings for a log of 20,000 steps.
