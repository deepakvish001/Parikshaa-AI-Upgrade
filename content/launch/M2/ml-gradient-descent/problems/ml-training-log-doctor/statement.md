Name what is wrong with a loss curve $L_0, L_1, \dots, L_{m-1}$, and give one number about it.

Ask in this order; the **first** yes gives the name:

1. `broken`: is some loss not finite (`nan`, or `inf`)?
2. `runaway`: is the last loss larger than the first?
3. `bouncing`: step $i$, $1 \le i \le m-2$, is a **turn** when the loss goes strictly up on one side and strictly down on the other (down to it and up after, or the reverse). Bouncing means **more than half** of these $m-2$ inner steps are turns.
4. `stuck`: is the last loss above half the first, while among the last `window` losses max minus min is below one hundredth of the first loss?

If all are no, it is `healthy`. The number is:

- `broken`: the first step with a non-finite loss.
- `runaway`, `healthy`: the step with the smallest loss, earliest if several.
- `bouncing`: the number of turns.
- `stuck`: the earliest step $s$ from which to the end max minus min loss is below one hundredth of the first loss.

**Write `diagnose(loss, window)`.** `loss` is a 1-D float array.

**Return the name and the number.** The surrounding program reads the cases and prints the results.
