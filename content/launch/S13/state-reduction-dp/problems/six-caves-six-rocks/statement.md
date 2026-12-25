A cave system has `n` caves and `m` tunnels. A tunnel joins two caves and can be walked both ways. Cave `i` has a wall of one rock kind, `kind[i]`, and a show value, `worth[i]`.

A geology tour visits exactly six caves in a row: from each cave it walks through one tunnel to the next. **The six caves must have six different rock kinds.** Any cave may be the first one, and the tour does not have to return.

**Find the largest total show value of the six caves of such a tour.** If no such tour exists, the answer is `-1`.

Write the function `bestTour(n, kind, worth, tunnels)` (in Python and C: `best_tour`) that returns this number.
