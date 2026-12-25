A harbour rowing league publishes the rating change `delta[i]` of each of its `n` races. The rating has a **floor** `floor`: after every race, a rating below the floor is raised to the floor.

A rower with rating `start` wants to know, from past results, which stretches of the season would have been worth rowing. A stretch is a choice of races `l, l+1, ..., r`: start with rating `start`, row exactly these races in order, with the same changes and the same floor.

**Count the stretches that end with a rating strictly higher than `start`.**

Write the function `risingStretches(start, floor, delta)` (in Python and C: `rising_stretches`; C calls the floor `bottom`).
