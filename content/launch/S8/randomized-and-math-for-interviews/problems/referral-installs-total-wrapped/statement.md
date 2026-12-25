A phone app runs a referral campaign. On day `1` it gets `a` installs. On every next day it gets `r` times the installs of the day before. The campaign lasts `n` days.

The app's screen has a small counter that shows the total installs of all `n` days **modulo `m`**. The number `m` can be any number, prime or not.

**For each campaign, find what the counter shows at the end.**

Write the function `counterShows(a, r, n, m)` (in Python and C: `counter_shows`) that returns this value.
