Find the cheapest walk from the top to the bottom of a triangle of prices.

The triangle has `n` steps. Step `1` at the top has 1 stall, step `2` has 2 stalls, and step `i` has `i` stalls. You start at the top stall and walk down one step at a time.

From stall `j` of a step you can go only to stall `j` or stall `j + 1` of the next step. You pay the price of every stall you visit. You may end at any stall of the bottom step.

**Return the smallest total money needed to reach the bottom step.**

Write the function `cheapestDescent(price)` (in Python and C: `cheapest_descent`) that returns this total.
