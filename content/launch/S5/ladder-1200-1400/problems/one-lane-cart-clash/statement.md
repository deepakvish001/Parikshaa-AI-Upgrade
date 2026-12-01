Near Muzaffarnagar, the road between the sugarcane fields is so narrow that only one cart fits. At one moment there are `n` carts on it, in a row from **west** to **east**. Each cart moves either east or west, all at the same speed, and each carries a load of sugarcane.

When a cart moving east and a cart moving west **meet**, the drivers stop and argue. The cart with the **lighter** load must back off into the field and leaves the road for good; the heavier cart drives on. If the two loads are **equal**, both go into the field.

Two carts moving the same way never meet. A west-moving cart that is **west** of an east-moving cart never meets it either: they drive apart. Carts keep driving until no more meetings are possible.

**Print the carts that are still on the road at the end, from west to east.**

In the input, a cart is a non-zero integer: a positive number `x` is a cart moving east with load `x`, and a negative number `-x` is a cart moving west with load `x`. Print the carts left in the same form. If no cart is left, print only `0`.

Write a function `cartsLeft(carts)` (in Python and C: `carts_left`) that returns the carts left. There can be 100000 carts, so replaying the road meeting by meeting from the start is too slow when one heavy cart pushes thousands of others away.
