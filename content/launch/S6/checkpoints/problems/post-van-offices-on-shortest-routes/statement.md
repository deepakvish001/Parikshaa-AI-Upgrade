**Find the number of roads on a shortest route from office `1` to office `n`, the number of possible offices and the number of certain offices.**

- There are `n` post offices and `m` two-way roads.
- A **shortest route** uses the fewest roads. There may be many.
- An office is **possible** if at least one shortest route passes through it, and **certain** if all of them do.
- Offices `1` and `n` count too.

If office `n` cannot be reached, the answer is `-1 0 0`.

Write `routeOffices(n, roads)` (in Python and C: `route_offices`).
