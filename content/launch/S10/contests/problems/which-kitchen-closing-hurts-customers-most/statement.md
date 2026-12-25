A city has `n` junctions joined by **one-way** roads; each road takes some minutes to ride. Some junctions have a kitchen. Junction `i` has `customers[i]` customers waiting.

Every customer is served from the kitchen that can reach their junction fastest, riding along the road directions. A customer at a kitchen's own junction needs `0` minutes. Customers whom no kitchen can reach today are ignored.

The control room asks: if **exactly one kitchen** closes, how bad is it? Its damage is two numbers:

- **stranded**: customers who could be reached before, but cannot be reached now;
- **extra**: the total rise in delivery minutes over all customers who can still be reached.

**Find the kitchen whose closing does the most damage.** More stranded customers is worse. With equal stranded counts, more extra minutes is worse. If both are equal, take the smallest junction number.

Write the function `worstClosure(n, customers, kitchens, roads)` (in Python and C: `worst_closure`) that returns the kitchen's junction, its stranded count and its extra minutes.
