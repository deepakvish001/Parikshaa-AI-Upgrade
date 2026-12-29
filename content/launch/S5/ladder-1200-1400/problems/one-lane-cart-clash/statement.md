`n` carts are in a row on a one-lane road, from **west** to **east**. Each moves east or west at the same speed and carries a load.

In the input a cart is a non-zero integer: a positive `x` moves east with load `x`, and a negative `-x` moves west with load `x`.

When an east-moving cart and a west-moving cart **meet**, the one with the **lighter** load leaves the road for good and the heavier one drives on. If the loads are **equal**, both leave. Carts moving the same way never meet. A west-moving cart that is **west** of an east-moving cart never meets it either.

**Print the carts still on the road when no more meetings are possible, from west to east**, in the same signed form. First print their number `m`; if none is left, print only `0`.

Write a function `cartsLeft(carts)` (in Python and C: `carts_left`) that returns the carts left. There can be 100000 carts, so replaying the road meeting by meeting from the start is too slow when one heavy cart pushes thousands of others away.
