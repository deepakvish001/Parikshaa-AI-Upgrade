A school app gives each child an **energy meter**. Coming to school, sports and homework add points; a missed day takes points off. The meter goes from `0` to `cap`, and it can never show anything outside.

Every evening the app does this for each child:

$$\text{energy}_{today} = \min(\text{cap}, \max(0, \text{energy}_{yesterday} + \text{change}_{today}))$$

In words: add today's change to **what the meter showed yesterday**. If the result is below 0, the meter shows 0. If it is above `cap`, the meter shows `cap`. What was cut off is lost for ever: tomorrow starts from what the meter shows.

**Write `energy_table(start, change, cap)`.** `start` has shape `(n,)`: the meter of each of `n` children before the first day. `change` has shape `(T, n)`: one row for each of `T` days, one column for each child. Return an array of shape `(T, n)`: row `d` is what all the meters show in the evening of day `d`.

Do not change `start` or `change`: the program around your function checks them after your call and prints `inputs changed` if they are different. It also reads the cases and prints your table.
