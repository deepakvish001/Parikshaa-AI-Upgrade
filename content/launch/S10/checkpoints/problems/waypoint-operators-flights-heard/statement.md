For every waypoint, count the flights its radio operator hears.

- `n` waypoints and `n - 1` airways form a tree.
- There are `q` flights. Flight `k` takes the simple route from `s_k` to `t_k`, over every waypoint on it, ends included.
- The operator at `w` hears a flight that passes over `w` or over a waypoint joined to `w` by one airway.

**For every waypoint, find how many flights are heard.** A flight counts once, even if it passes several audible waypoints.

Write the function `heardFlights(n, airways, flights)` (in Python and C: `heard_flights`) that returns the `n` numbers for waypoints `1` to `n`.
