A village fair has `n` rides and a group of `m` children. Child `i` is `height[i]` cm tall. Ride `j` allows a child whose height is **from `low[j]` to `high[j]`, both included**.

**Write the function `ride_table(height, low, high)` that returns a bool array of shape `(m, n)`**, where cell `(i, j)` is `True` when child `i` may sit on ride `j`.

`height` has shape `(m,)`, and `low` and `high` have shape `(n,)`. All have dtype `int64`. Do not change them. If `low[j] > high[j]`, nobody may sit on that ride.
