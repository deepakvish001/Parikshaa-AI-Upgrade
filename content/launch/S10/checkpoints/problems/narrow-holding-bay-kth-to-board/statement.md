Beside a jet bridge there is a long, very narrow waiting bay with a single opening. People in it cannot pass each other. `n` passengers, numbered `1` to `n`, stand in a queue outside in this order.

Again and again, one of two things happens:

- the next passenger of the queue walks into the bay, or
- the passenger nearest the opening (the one who walked in last among those still inside) leaves the bay and boards the aircraft.

This goes on until all `n` have boarded. Passengers can board only through the bay. Different choices give different **boarding orders**.

**Count the boarding orders in which passenger `x` is the `k`-th person to board. Print the count modulo `1000000007`.**

Write the function `boardingOrders(n, x, k)` (in Python and C: `boarding_orders`).
