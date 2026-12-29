Keep a running total for each child that is clipped to the range `0` to `cap` after **every** day, and return all the daily values.

$$\text{energy}_{today} = \min(\text{cap}, \max(0, \text{energy}_{yesterday} + \text{change}_{today}))$$

Add today's change to **what the meter showed yesterday**. Below 0 it shows 0, above `cap` it shows `cap`. What was cut off is lost for ever: tomorrow starts from what the meter shows.

**Write `energy_table(start, change, cap)`.**

- `start` has shape `(n,)`: the meter of each of `n` children before the first day.
- `change` has shape `(T, n)`: one row for each of `T` days, one column for each child.

**Return an array of shape `(T, n)`**: row `d` is what all the meters show in the evening of day `d`.

Do not change `start` or `change`: the surrounding program checks them after your call and prints `inputs changed` if they differ. It also reads the cases and prints your table.
