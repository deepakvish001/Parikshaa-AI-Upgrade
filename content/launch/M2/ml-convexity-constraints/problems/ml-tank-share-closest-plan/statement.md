For each day, find the non-negative shares with a given total that are closest to the plan.

`V[i]` is the plan for day `i`: litres for each field. It may contain negative numbers and need not add up to the water available, `B[i]`. The real shares `W[i]` must satisfy:

- no share is negative;
- the day's shares add up to exactly `B[i]`.

Among all such rows take the one closest to the plan, with the smallest

$$\sum_{j} (W_{ij} - V_{ij})^2$$

There is exactly one.

**Write `share_tank(V, B)`.** `V` is a float array of shape `(m, d)` and `B` of shape `(m,)`. Each day is solved on its own.

**Return `W`, a float array of shape `(m, d)`**, with fields in the same order as in `V`. If `B[i]` is 0, the whole row is 0. Do not change the inputs.

The surrounding program reads the days and prints the shares.
