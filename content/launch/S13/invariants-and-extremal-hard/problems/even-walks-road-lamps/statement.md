A town has `n` puzzle clubs and `m` two-way roads between them. Road `i` has one lamp, which is on (`1`) or off (`0`). The lamps are written as a string `s` of `m` characters: character `i` is the lamp of road `i`.

Each time somebody walks along a road from one end to the other, the lamp of that road flips: on becomes off, and off becomes on.

A **round walk** starts at any club, goes along roads and ends at the club where it started. It may pass the same club or the same road many times. The town allows only round walks with an **even** number of steps, where each road walked counts as one step every time.

You may make any number of such walks, one after another, also none.

**Find the smallest string `s`, in dictionary order, that can be left at the end.**

Write the function `smallestLamps(n, roads, s)` (in Python and C: `smallest_lamps`) that returns this string.
