Move people's duty start times from an old plan to a new one at the smallest cost, on a circular clock.

**Write `least_shift_cost(times, old, new, day, later, earlier)`.** The clock is `0` to `day - 1`, then 0 again. `times`, `old`, `new` are 1-D integer arrays of length `n`; times all different, **in any order**: `old[i]` people start at `times[i]` now, `new[i]` should. Totals are equal, and it does not matter who starts where.

Starting **later** costs `later` rupees a minute, **earlier** costs `earlier` a minute. The clock is a ring: minute `day - 10` to minute 5 is 15 minutes later. Each person may be moved in the cheaper direction.

**Return two whole numbers:**

1. the smallest total payment to turn the old plan into the new;
2. the smallest total if nobody may be moved across midnight (the step between `day - 1` and `0`, either way).

Do not change the inputs.
