The royal mint hires watchmen for the next `T` nights. There are `n` offers. Offer `i` is one watchman who stands guard on **every** night from `l_i` to `r_i`, both included, for a total fee `c_i`. You may accept an offer or refuse it; you cannot accept a part of it.

The treasury has two rules for every night `t`:

- at least `lo_t` accepted watchmen must be on duty, so that the gold is safe;
- at most `hi_t` accepted watchmen may be on duty, because the guard room has only that many beds.

**Find the smallest total fee of a set of offers that obeys both rules on every night.** If no set does, print `-1`.

Write the function `cheapestWatch(t, lo, hi, offers)` (in Python and C: `cheapest_watch`), where each offer is given as `l, r, c`, that returns the answer.
