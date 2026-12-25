`n` mountain villages are joined by `n - 1` trails, so that there is exactly one route between any two villages. Each trail has a length `t`, the minutes it takes to walk, and a width `w`.

A goat has lost its way. In a village it picks one of the trails of that village **at random**: a trail is picked with probability `w` divided by the sum of the widths of all trails there. It may go straight back the way it came. It walks that trail in `t` minutes and picks again.

`k` villages have a shepherd's hut. The goat is caught as soon as it is in a village with a hut.

**For every village, find the expected number of minutes until the goat is caught, if it starts there.**

Write the function `wanderTimes(n, huts, trails)` (in Python and C: `wander_times`) that returns these `n` numbers in order of the villages.
