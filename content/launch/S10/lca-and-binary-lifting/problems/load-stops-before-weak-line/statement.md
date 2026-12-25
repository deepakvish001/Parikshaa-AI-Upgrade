A town grid has `n` poles joined into a tree. Pole `1` is at the substation. Every other pole `i` has one line to pole `parent[i]`, and that line can carry at most `rating[i]` units.

The board sends a load of `w` units from pole `u` towards pole `v`, along the only route between them. The load crosses one line after another. It **stops before the first line whose rating is less than** `w`. A line whose rating equals `w` carries it.

**For each request, find the pole where the load stops.** If it crosses every line, that is `v`. Requests are separate from each other.

Write the function `stopPole(n, parent, rating, requests)` (in Python and C: `stop_pole`) that returns one pole for every request.
