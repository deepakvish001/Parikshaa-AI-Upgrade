A hostel notes its electricity use once a day. The warden reads the values in order and keeps a list of **normal** days.

The first day is always normal. Every later day is a **spike** if its value is **more than** `k` units above the average of all normal days before it. Otherwise it is normal and joins the list. A spike never joins the list, so it does not change the average.

**Count the spikes.** The average is exact: it is not rounded.

Write the function `countSpikes(k, use)` (in Python and C: `count_spikes`) that returns the number of spikes.
