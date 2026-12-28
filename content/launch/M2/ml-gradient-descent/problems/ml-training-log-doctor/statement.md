Every night Farhan starts many training runs, and in the morning he reads their logs. A log is the row of losses $L_0, L_1, \dots, L_{m-1}$, one for each step. He asks four questions, always in this order, and the **first** one answered with yes gives the name of the run:

1. `broken`: is some loss not a finite number (`nan`, or `inf` for endless)?
2. `runaway`: is the last loss larger than the first one?
3. `bouncing`: are there too many turns? Step $i$, with $1 \le i \le m-2$, is a **turn** when the loss goes strictly up on one side of it and strictly down on the other: down to it and up after it, or the other way. The run bounces when **more than half** of these $m-2$ inner steps are turns.
4. `stuck`: is the last loss above half of the first one, while among the last `window` losses the largest minus the smallest is below one hundredth of the first loss?

If every answer is no, the run is `healthy`. With the name he writes one whole number:

- `broken`: the first step whose loss is not finite.
- `runaway` and `healthy`: the step with the smallest loss; the earliest one if there are several.
- `bouncing`: the number of turns.
- `stuck`: the earliest step $s$ where the flat stretch begins: from $s$ to the end, the largest minus the smallest loss is below one hundredth of the first loss.

**Write `diagnose(loss, window)`.** `loss` is a 1-D float array. Return the name and the number.

The program around your function reads the cases and prints the results.
