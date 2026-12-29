Count the orders you can pay for when the costliest dish of an order is free.

There are `n` dishes, and dish `i` costs `price[i]` rupees. An order is any non-empty set of dishes, each at most once. **The costliest dish of the order is free**; if several share the highest price, only one is free. You pay for the others, with `B` rupees.

**Return the number of orders you can pay for.** Dishes are different even with equal prices, so two orders differ if some dish is in one and not in the other.

Write the function `countOrders(n, B, price)` (in Python and C: `count_orders`).
