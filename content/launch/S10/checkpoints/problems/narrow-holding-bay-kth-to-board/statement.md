Count the boarding orders in which passenger `x` is the `k`-th to board.

- `n` passengers, numbered `1` to `n`, queue in this order.
- They can board only through a narrow bay with one opening, where nobody can pass another.
- Again and again, either the next passenger of the queue walks into the bay, or the one nearest the opening (who walked in last) leaves and boards.
- This goes on until all `n` have boarded. Different choices give different boarding orders.

**Count the orders with passenger `x` as the `k`-th to board, modulo `1000000007`.**

Write the function `boardingOrders(n, x, k)` (in Python and C: `boarding_orders`).
