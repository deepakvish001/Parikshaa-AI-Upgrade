A helpline is open round the clock. Its clock has `day` minutes, from `0` to `day - 1`, and after the last minute it begins again at 0. People start their duty at fixed times. The old plan has `old[i]` people starting at minute `times[i]`, the new plan wants `new[i]` people there. Both plans have the same number of people in all, and it does not matter who starts where.

Every person whose start must change is paid for it. Starting **later** costs `later` rupees a minute, starting **earlier** costs `earlier` rupees a minute. The clock is a ring: from minute `day - 10` to minute 5 is 15 minutes later. Each person may be moved in the cheaper direction.

**Write `least_shift_cost(times, old, new, day, later, earlier)`.** `times`, `old` and `new` are 1-D integer arrays of the same length `n`; the times are all different and come in **any order**. Return two whole numbers:

1. the smallest total payment that turns the old plan into the new one;
2. the smallest total payment if nobody may be moved across midnight, that is, over the step between minute `day - 1` and minute `0`, in either direction.

Do not change the inputs. The program around your function reads the cases and prints the results.
