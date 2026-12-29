**After each new route, print the largest possible score, and the number of different sets of safe islands that give this score**, modulo `1000000007`.

- There are `n` islands. Island `i` has a treasury worth `a_i`. At first there are no sea routes.
- `m` routes are opened one by one, and every route comes with exactly one patrol boat.
- The boat of a route must be anchored at one of the two islands of that route, or stay unused.
- An island is **safe** if at least one boat is anchored there. The **score** is the total treasury of the safe islands.
- Boats may be moved again after every new route.
- Two sets differ if some island is in one and not in the other; where each boat stands does not matter.

Write the function `patrolReport(a, routes)` (in Python and C: `patrol_report`) that returns the two numbers for every route.
