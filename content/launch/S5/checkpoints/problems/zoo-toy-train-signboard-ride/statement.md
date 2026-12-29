Add up the stars from at most `k` visits of a train that follows signboards.

There are `n` enclosures, numbered `1` to `n`. From enclosure `i` the train goes to `next[i]`; `next[i] = 0` means it leaves and the ride ends. Enclosure `i` gives `star[i]` stars **every time** it is visited.

The ride starts at `start`, which is the first visit, and stops after `k` visits, or earlier at the exit.

**Return the total number of stars.**

Write the function `rideStars(start, k, next, star)` (in Python and C: `ride_stars`). Arrays are indexed from 1. In C++, Java, C and JavaScript the signboard array is called `nxt`.
