`n` voting booths stand along one road, numbered `1` to `n` in order. Before election day an observer inspects every booth exactly once, one booth per hour, in hours `1, 2, ..., n`.

In hour `1` she may start at any booth. After that, each new booth must be **next to the stretch of booths she has already inspected**: just left of it or just right of it. (Going from one end of the stretch to the other takes no time.) Booth `i` is ready only during some hours: it must be inspected in an hour `t` with `a_i ≤ t ≤ b_i`.

**Count the valid inspection orders.** Two orders are different if in some hour a different booth is inspected. Give the count modulo `1000000007`.

Write the function `countOrders(a, b)` (in Python and C: `count_orders`).
