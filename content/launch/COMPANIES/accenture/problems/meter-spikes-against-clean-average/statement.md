Count the days whose use is more than `k` above the average of the normal days before them. Values are read in order.

The first day is always normal. Every later day is a **spike** if its value is **more than** `k` units above the average of all normal days before it. Otherwise it is normal and joins that list. A spike never joins it, so it does not change the average.

**Count the spikes.** The average is exact: it is not rounded.

Write the function `countSpikes(k, use)` (in Python and C: `count_spikes`) that returns the number of spikes.
