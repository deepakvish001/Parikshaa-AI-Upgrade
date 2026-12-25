Meera has a flask of liquid on an old heater. Its temperature is a whole number of degrees from `0` to `n`. In one minute it goes up by 1 or down by 1, each with probability `1/2`, whatever happened before.

- At degree `i` she can sell the flask at once for `a[i]` rupees. Then the story ends. If `a[i] = -1`, nobody buys at this degree, and she has to wait.
- If she waits at degree `i`, she first pays `c[i]` rupees for the gas of this minute.
- At degree `0` and at degree `n` she must sell at once. These two degrees always have a price.

Before every minute she knows the temperature and can choose freely: sell now or wait. **For each of `q` starting degrees, find the largest expected profit (price minus all the gas she paid) that a plan can reach.** A profit can be negative. It is always a fraction; print it in lowest terms.

Write the function `bestPlans(price, cost, starts)` (in Python and C: `best_plans`) that returns the fractions.
