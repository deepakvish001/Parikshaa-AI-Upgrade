**For each of `q` starting degrees, find the largest expected profit (sale price minus all gas paid) that a plan can reach.**

A flask's temperature is a whole degree from `0` to `n`. In one minute it goes up 1 or down 1, each with probability `1/2`, independent of the past.

- At degree `i` you may sell at once for `a[i]` rupees, which ends it. If `a[i] = -1`, nobody buys there and you must wait.
- To wait at degree `i`, you first pay `c[i]` rupees for this minute's gas.
- At degrees `0` and `n` you must sell at once. Both always have a price.

Before every minute you know the temperature and choose: sell or wait. A profit can be negative. It is always a fraction; print it in lowest terms.

Write `bestPlans(price, cost, starts)` (in Python and C: `best_plans`) that returns the fractions.
