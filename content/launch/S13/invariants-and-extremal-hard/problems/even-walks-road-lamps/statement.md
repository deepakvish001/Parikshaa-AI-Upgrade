**Find the smallest lamp string, in dictionary order, that can be left after making closed walks of even length.** There are `n` clubs and `m` two-way roads. Road `i` has a lamp, on (`1`) or off (`0`), and character `i` of the string `s` is that lamp.

Every time a road is walked, its lamp flips.

A **round walk** starts at any club and ends at the same club. It may repeat clubs and roads. Only walks with an **even** number of steps are allowed, counting a road every time it is walked.

You may make any number of such walks, also none.

Write `smallestLamps(n, roads, s)` (in Python and C: `smallest_lamps`) that returns this string.
