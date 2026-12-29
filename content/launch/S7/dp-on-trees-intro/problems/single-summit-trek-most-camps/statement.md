Find the longest path in a tree along which heights strictly go up and then strictly go down.

There are `n` camps joined by `n - 1` trails, so there is exactly one route between any two camps. Every camp `i` except camp `1` has a trail to the camp `parent[i]`. Camp `i` is at height `height[i]` metres.

A trek walks along one route and visits each camp on it once. The heights must first **strictly go up**, and after the highest camp **strictly go down**. The up part or the down part may be empty, so a trek that only climbs, only descends, or has one camp is also fine.

**Return the largest number of camps in such a trek.**

Write the function `summitTrek(n, parent, height)` (in Python and C: `summit_trek`) that returns this number.
