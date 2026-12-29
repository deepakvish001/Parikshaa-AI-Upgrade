`n` sluice gates form a tree: gate `1` is at the headworks and every other gate `i` is joined to `parent[i]`.

Each gate has settings `add low high`. When a flow of `x` units passes it, in order: it becomes `x + add` (`add` may be negative); if now below `low`, it is topped up to `low`; if above `high`, it becomes `high`.

Queries:

- `1 u add low high`: gate `u` gets new settings.
- `2 u v x`: a flow of `x` units starts at gate `u` and follows the only route to gate `v`, passing every gate on it, including `u` and `v`. **Print the flow that comes out of gate `v`.**

Write the function `throughGates(n, parent, gates, queries)` (in Python and C: `through_gates`) that returns the answers of the type 2 queries in order.
