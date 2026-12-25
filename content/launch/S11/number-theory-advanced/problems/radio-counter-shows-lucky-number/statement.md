The radio station of a village has an old counter on its wall. At minute `0` it shows the remainder of `1` after dividing by `m`. At every next minute the shown number is multiplied by `a`, and only the remainder after dividing by `m` stays.

The listener who guessed the lucky number `b` gets one point for every minute on which the counter shows `b`. The show runs for minutes `1` to `N`. Note that `m` **need not be prime**.

**Count the minutes from `1` to `N` at which the counter shows `b`.**

Write the function `countShows(m, a, b, N)` (in Python and C: `count_shows`) that returns this count.
