A tea garden near Jorhat has one roller and one oven. A batch of leaves goes through three steps:

1. the **roller** works on it for `a_i` minutes;
2. it **rests** on a tray for at least `r_i` minutes; any number of batches can rest at the same time;
3. the **oven** dries it for `b_i` minutes.

The roller and the oven each work on one batch at a time and never stop in the middle of a batch. The trays stand in one row, so **the oven must take the batches in the same order as the roller did**. The manager chooses that order. Work starts at minute `0`.

The day's list is empty at first. Then `q` changes come. Each change names one batch: if it is not on the list, it is added; if it is on the list, it is removed.

**After every change, find the earliest minute at which the oven can finish all batches of the list**, with the best order for that list.

Write the function `ovenTimes(n, a, r, b, changes)` (in Python and C: `oven_times`) that returns the `q` answers.
