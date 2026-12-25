A delta canal network has `n` sluice gates joined as a tree, gate `1` at the headworks and every other gate `i` joined to gate `parent[i]`.

Each gate has three settings `add low high`. When a flow of `x` units passes it, three things happen in order. The flow becomes `x + add` (`add` may be negative: seepage). If it is now below `low`, a pond tops it up to `low`. If it is above `high`, the extra spills and `high` goes on.

Process the queries in order:

- `1 u add low high`: gate `u` gets new settings.
- `2 u v x`: a flow of `x` units starts at gate `u` and follows the only route to gate `v`. It passes every gate on the route, including `u` and `v`. **Print the flow that comes out of gate `v`.**

Write the function `throughGates(n, parent, gates, queries)` (in Python and C: `through_gates`) that returns the answers of the type 2 queries in order.
