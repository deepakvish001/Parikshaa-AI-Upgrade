Find the kitchen whose closing does the most damage.

- `n` junctions are joined by **one-way** roads, each taking some minutes. Junction `i` has `customers[i]` customers.
- Every customer is served by the kitchen that can reach their junction fastest along the road directions. At a kitchen's own junction it takes `0` minutes. Customers no kitchen can reach today are ignored.

If **exactly one kitchen** closes, its damage is:

- **stranded**: customers reachable before but not now;
- **extra**: total rise in delivery minutes over customers still reachable.

**More stranded is worse; on a tie, more extra is worse; if both are equal, take the smallest junction number.**

Write the function `worstClosure(n, customers, kitchens, roads)` (in Python and C: `worst_closure`) that returns the kitchen's junction, its stranded count and its extra minutes.
