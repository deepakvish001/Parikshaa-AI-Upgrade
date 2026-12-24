A brick kiln has a queue of `n` orders that must be handled in the given order. Order `i` needs heat `h[i]` and has `b[i]` bricks. The kiln is lit once and **its heat can only go up**. So the owner may skip any orders, but each order she accepts must need **strictly more heat** than the one accepted before it.

**Find the largest total number of bricks she can fire in one lighting.**

Write the function `mostBricks(n, h, b)` (in Python and C: `most_bricks`) that returns this total.
