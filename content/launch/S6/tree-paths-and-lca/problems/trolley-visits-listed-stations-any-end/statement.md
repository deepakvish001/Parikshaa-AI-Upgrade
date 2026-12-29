Starting at station `s` of a binary tree, find the fewest sections needed to visit all `k` listed stations.

- Every station has its own code. Neighbouring stations are joined by one section.
- The stations may be visited in **any order**.
- A section may be ridden as often as needed.
- The ride may stop **wherever the last inspection is**: there is no need to return to `s`.

**Return the fewest sections ridden.**

Write the function `shortestRide(root, s, wanted)` (in Python and C: `shortest_ride`) that returns this number.
