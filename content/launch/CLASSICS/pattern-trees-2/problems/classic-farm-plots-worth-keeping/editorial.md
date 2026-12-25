## Problem

**Keep exactly the plots that lie on a route with a total of at least the limit.**

```text
Input            Output
7 10             5
5 2 -1 4 1 3 8   1 2 3 4 7
1 1 2 2 3 3
```

The routes total 11, 8, 7 and 12. The limit is 10, so only the routes to plots 4 and 7 are good. They use plots 1, 2, 3, 4 and 7.

## Understand The Problem

- A route must end at an end plot. It cannot stop in the middle.
- A plot needs only one good route through it to stay.
- A total equal to the limit is good.

> **Note:** A plot with one onward plot is not an end. Its missing side is not a route.

## Coming Up With The Solution

### Example 1: a loss after a good start

Take 3 plots in a line with values 9, 1 and -5, and limit 8. The sum is 10 at the second plot, but the only route totals 5. So all three plots are removed.

**Why this example?** It shows that the sum in the middle of a route decides nothing.

### Brute force

Start at every end plot, walk back to the gate and mark the route if it is good. With a long farm and 25000 side plots this is about 300 million steps.

### Optimal

A plot stays when the best route through it is good. Go forward and give every plot the sum from the gate. An end plot's best total is that sum. Then go backward and give every parent the largest total of its children. Each plot is handled twice. Removal is automatic: a parent whose children all fail has a failing total too. In an interview you would write the same idea as one recursion that returns keep or drop.

## Writing The Solution

Read the input, call `worthPlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-farm-plots-worth-keepi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: treating a missing child as the end of a route, so a plot is kept by a route that does not exist.

**Send the sum down, bring the best result up.**
