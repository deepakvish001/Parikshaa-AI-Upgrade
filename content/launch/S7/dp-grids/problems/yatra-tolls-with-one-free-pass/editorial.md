## Problem

**Find the cheapest trip when one town on the way costs nothing.**

```text
Input   Output
2 3     10
2 9 3
4 6 5
```

The route 2, 9, 3, 5 with 9 free costs 10. The route 2, 4, 6, 5 is cheaper before the coupon, but costs 11 after it.

## Understand The Problem

- The first and last towns also charge.
- The coupon works in one town only.
- Route and coupon town are chosen together.

> **Note:** The best route with the coupon may differ from the best route without it.

## Coming Up With The Solution

### Example 1: an expensive town worth visiting

Take one row `5 8 2`. Unused costs are 5, 13, 15. Used costs are 0 at the first town, then min(0 + 8, 5) = 5, then min(5 + 2, 13) = 7. The answer is 7, with the coupon on the 8.

**Why this example?** It shows the choice of using the coupon here or earlier.

### Brute force

Make every route and subtract its largest toll. On a 300 by 300 map there are more than 10 to the power 170 routes.

### Optimal

Keep two costs for each town. `keep` is the cheapest with the coupon unused: the toll plus the smaller `keep` of the town above or left. `used` is the smaller of the toll plus a neighbour's `used`, or a neighbour's `keep` with this toll skipped. One array for each, filled row by row. Answer: `used` at the last town, since using the coupon never costs more.

## Writing The Solution

Read the input, call `cheapestWithPass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:yatra-tolls-with-one-free-pass-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: choosing the route first and applying the coupon after.

**One extra choice in a path becomes one extra state per cell.**
