Count the customer orders in which the change box never goes below `0` or above `m` notes.

- Juice costs ₹10. `a` customers pay with a ₹10 note and `b` with a ₹20 note.
- A ₹20 customer must get one ₹10 note back.
- The box holds only ₹10 notes. It starts with `c` and can never hold more than `m`.
- A ₹10 customer puts one note in. A ₹20 customer takes one out.
- Two orders are different if at some place one has a ₹10 customer and the other a ₹20 customer.

**Return the count modulo `1000000007`.**

Write the function `queueWays(a, b, c, m)` (in Python and C: `queue_ways`).
