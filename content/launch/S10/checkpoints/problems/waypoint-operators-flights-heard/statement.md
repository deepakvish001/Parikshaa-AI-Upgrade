An airway network has `n` waypoints joined by `n - 1` airways. From any waypoint you can reach every other one, so there is exactly one simple route between two waypoints.

Today `q` flights fly. Flight `k` takes the simple route from waypoint `s_k` to waypoint `t_k`, passing over every waypoint on it, including both ends.

The radio operator at waypoint `w` hears a flight if the flight passes over `w` itself or over a waypoint joined to `w` by one airway.

**For every waypoint, find how many flights its operator hears.** A flight is counted once by an operator, even if it passes several waypoints that the operator can hear.

Write the function `heardFlights(n, airways, flights)` (in Python and C: `heard_flights`) that returns the `n` numbers for waypoints `1` to `n`.
