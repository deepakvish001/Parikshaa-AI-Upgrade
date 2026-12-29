For each request, find the pole where a load sent from `u` towards `v` stops.

`n` poles are joined into a tree. Pole `1` is at the substation. Every other pole `i` has one line to pole `parent[i]`, which can carry at most `rating[i]` units.

A load of `w` units crosses one line after another along the only route. It **stops before the first line whose rating is less than** `w`. A line whose rating equals `w` carries it.

**Return the pole where it stops.** If it crosses every line, that is `v`. Requests are separate from each other.

Write the function `stopPole(n, parent, rating, requests)` (in Python and C: `stop_pole`) that returns one pole for every request.
