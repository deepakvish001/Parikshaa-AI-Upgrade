A messenger carries a letter from village `1` to village `n` over mountain tracks. A track joins two villages, can be walked both ways and takes some metres. Two villages may be joined by more than one track.

The messenger always follows **some shortest route** from village 1 to village n, but nobody knows which one. The control room knows only how many metres `x` he has walked.

**For each of `q` values of `x`, count the different places where the messenger can be after walking exactly `x` metres.** A place is a village, or a point strictly inside a track. A village counts once, however many routes pass through it. Points on two different tracks are different places. If he cannot have walked `x` metres on any shortest route, the count is `0`.

Write the function `placesAfter(n, tracks, asked)` (in Python and C: `places_after`) that returns one count for each value, in the given order.
