A dam feeds canals that join `n` landings. There are `n - 1` canal stretches, and every landing can be reached from every other by exactly one route. Stretch `i` joins `u[i]` and `v[i]` and is `w[i]` metres wide.

A route between two landings is **comfortable** if the **average width** of its stretches is at least `T` metres. All stretches count equally.

**Count the unordered pairs of different landings whose route is comfortable.**

Write the function `wideRoutes(n, T, u, v, w)` (in Python and C: `wide_routes`) that returns the count.
