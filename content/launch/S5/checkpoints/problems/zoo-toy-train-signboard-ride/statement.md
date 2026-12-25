A zoo has `n` enclosures, numbered `1` to `n`. A toy train goes from one enclosure to the next. The signboard at enclosure `i` says where the train goes after it: `next[i]`. If `next[i] = 0`, the train leaves through the exit gate and the ride ends.

Seeing enclosure `i` gives a child `star[i]` stars. An enclosure gives its stars **every time** the train visits it.

The ride starts at enclosure `start`, which counts as the first visit. The child has a ticket for at most `k` visits. So the ride stops after `k` visits, or earlier at the exit gate.

**Find the total number of stars the child gets.**

Write the function `rideStars(start, k, next, star)` (in Python and C: `ride_stars`) that returns the total. The arrays are indexed from 1. In C++, Java, C and JavaScript the signboard array is called `nxt`.
