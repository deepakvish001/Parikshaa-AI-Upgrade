At the college fest you hold one food coupon. There are `n` dishes, and dish `i` costs `price[i]` rupees. With the coupon you place **one order**: any non-empty set of dishes, each dish at most once.

The coupon makes **the costliest dish of your order free**. If several dishes of the order share the highest price, only one of them is free. You pay for all the others, and you have `B` rupees.

**Count the orders you can pay for.** Dishes are different even when their prices are equal, so two orders are different if some dish is in one and not in the other.

Write the function `countOrders(n, B, price)` (in Python and C: `count_orders`) that returns the count.
