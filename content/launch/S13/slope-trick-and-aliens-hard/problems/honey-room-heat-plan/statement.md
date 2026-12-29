**Choose an integer temperature from `1` to `10^6` for every batch so that the total loss is smallest, and print the loss and the temperatures.** `n` batches pass through a warm room one after another.

- Batch `i` is best at `best[i]`; every degree above or below costs `weight[i]` rupees.
- The first temperature is free to choose.
- Between batch `i` and `i+1`, each degree of change costs `change[i]` rupees.

Any plan with the smallest loss is accepted.

Write `heatPlan(n, best, weight, change)` (in Python and C: `heat_plan`) that returns the `n` temperatures.
