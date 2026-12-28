## Problem

**Split the spread of all trains into the part inside routes and the part between routes, from slips that hold only count, mean and variance.**

```text
Input              Output
1                  8.000000 4.000000 4.000000 8.000000 0.500000
2 3
1 2 4.000 1.000
1 2 8.000 3.000
2 4 10.000 2.000
```

The two slips of route 1 have means 4 and 8. That gap belongs to the route's own variance, so it is 6 and not 2; both parts come out as 4 and the share is one half.

## Understand The Problem

- The slips are not the groups that are asked about. The routes are.
- `var` uses the divisor `count`, so `count` times `var` is a sum of squared gaps and such sums can be added.
- A route or a slip without trains has weight 0.

> **Note:** A share near 1 says that a train's route almost tells its time. A share near 0 says that the reason must be looked for elsewhere.

## Coming Up With The Solution

### Example 1: two bus lines

Line 1: slips (1 bus, mean 2, var 0) and (1 bus, mean 4, var 0), so mean 3 and variance 1. Line 2: (2 buses, mean 9, var 1). The mean of all is 6. Inside is (2·1 + 2·1)/4 = 1, between is (2·9 + 2·9)/4 = 9, share 0.9.

**Why this example?** Line 1 has a spread although both its slips say 0.

### Brute force

For each route, walk through all slips again. With 30,000 slips and 30,000 routes that is 900 million steps.

### Optimal

The sum of squared gaps of a group around its own mean, plus its count times the squared gap from that mean to another point, is the sum around that other point. Use it from slip to route, then from route to the whole. Sums by route number take one pass each, and shifting all means by the overall mean first keeps the squares small.

## Writing The Solution

Read the input, call `route_share`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + R) and the extra space is O(s + R).

Common mistake: Writing the variance as mean square minus squared mean. Near a million the squares are near $10^{12}$, and the few seconds that matter drown in the rounding.

**Spread of the whole is spread inside the groups plus spread of their means.**
