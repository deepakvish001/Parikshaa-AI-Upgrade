**Count the valid orders in which an observer can inspect `n` booths, modulo `1000000007`.**

- The booths stand along one road, numbered `1` to `n` in order.
- Every booth is inspected exactly once, one booth per hour, in hours `1, 2, ..., n`.
- In hour `1` the observer may start at any booth.
- After that, each new booth must be **next to the stretch already inspected**: just left of it or just right of it. Moving from one end of the stretch to the other takes no time.
- Booth `i` must be inspected in an hour `t` with `a_i ≤ t ≤ b_i`.
- Two orders are different if in some hour a different booth is inspected.

Write the function `countOrders(a, b)` (in Python and C: `count_orders`).
