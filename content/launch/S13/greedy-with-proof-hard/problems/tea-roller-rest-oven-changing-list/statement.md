**After each of `q` changes to a list of batches, find the earliest minute at which the oven can finish all of them**, with the best order for that list.

A batch goes through three steps:

1. the **roller** works on it for `a_i` minutes;
2. it **rests** at least `r_i` minutes; any number of batches can rest at once;
3. the **oven** dries it for `b_i` minutes.

Roller and oven each handle one batch at a time and never stop mid-batch. **The oven must take the batches in the same order as the roller did**, and you choose that order. Work starts at minute `0`.

The list is empty at first. Each change names one batch: it is added if not on the list, else removed.

Write `ovenTimes(n, a, r, b, changes)` (in Python and C: `oven_times`) that returns the `q` answers.
