Raw honey is kept in a warm room before it is packed. Today `n` batches pass through the room one after another. Batch `i` is best at temperature `best[i]`; every degree above or below it spoils honey worth `weight[i]` rupees.

The room can start at any temperature for the first batch at no cost. Between batch `i` and batch `i+1` the room can be made warmer or cooler, and each degree of change costs `change[i]` rupees.

**Choose an integer temperature from `1` to `10^6` for every batch so that the total loss is the smallest.** Print this loss and the temperatures. If several plans have the smallest loss, any of them is accepted.

Write the function `heatPlan(n, best, weight, change)` (in Python and C: `heat_plan`) that returns the `n` temperatures.
