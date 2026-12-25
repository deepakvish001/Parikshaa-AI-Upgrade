A ground station has `n` rooms joined by `m` two-way cables. A signal can pass through any number of rooms, and every room can reach every other room. `k` of the rooms have a tracking dish.

A cable is **vital** if, after only that cable is cut, some two dish rooms can no longer reach each other.

The team may lay **one** new cable between any two rooms, or lay nothing.

**Find the smallest possible number of vital cables after this.**

Write the function `vitalLinks(n, dish, edges)` (in Python and C: `vital_links`) that returns this number. Two rooms may already have more than one cable between them.
