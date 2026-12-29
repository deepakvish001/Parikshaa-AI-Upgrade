For every node of a tree, find the best score of a path that starts there.

`n` camps are joined by `n − 1` trails, so there is exactly one route between any two camps. Camp `i` has `v[i]` supply points. A trail between `a` and `b` costs `w` energy to walk.

An outing starts at a camp, follows the route to some other camp (or stays put), and **does not come back**. Its score is the supply of all camps on the route, including both ends, minus the energy of the trails used.

**For every camp, return the best score of an outing that starts there.**

Write the function `bestOutings(v, edges)` (in Python and C: `best_outings`) that returns `n` numbers.
