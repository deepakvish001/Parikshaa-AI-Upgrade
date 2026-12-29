Find the cheapest path across a grid when the cost of one cell on it can be skipped.

The towns are in `n` rows and `m` columns. Start in the top-left town and finish in the bottom-right town, moving only **right** or **down**. Every town you enter, including the first and the last, charges a toll.

You have **one coupon**: in at most one town of the route you pay nothing. You choose both the route and the town where the coupon is used.

**Return the smallest total toll.**

Write the function `cheapestWithPass(toll)` (in Python and C: `cheapest_with_pass`) that returns this total.
