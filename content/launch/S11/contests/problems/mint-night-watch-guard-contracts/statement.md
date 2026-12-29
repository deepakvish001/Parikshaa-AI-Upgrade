Watchmen are needed for the next `T` nights. There are `n` offers. Offer `i` is one watchman on **every** night from `l_i` to `r_i`, both included, for a total fee `c_i`. Accept an offer or refuse it; no partial acceptance.

For every night `t`:

- at least `lo_t` accepted watchmen must be on duty;
- at most `hi_t` accepted watchmen may be on duty.

**Find the smallest total fee of a set of offers that obeys both rules on every night.** If no set does, print `-1`.

Write the function `cheapestWatch(t, lo, hi, offers)` (in Python and C: `cheapest_watch`), where each offer is given as `l, r, c`, that returns the answer.
