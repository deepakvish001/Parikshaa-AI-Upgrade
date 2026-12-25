## Problem

**Find the cheapest connected road plan when one sponsor offer may be used, and which offer.**

```text
Input     Output
4 5       12 4
1 2 4 0
2 3 5 1
3 4 6 0
1 4 9 6
1 3 8 2
```

The plain plan is 15. Road 4 then costs 3 and replaces the road of 6, giving 12. No other offer goes lower.

## Understand The Problem

- Only one offer counts, and only for a road you build.
- The road number is 0 when offers do not help.
- Amounts can reach about 2 · 10^13, so use 64 bits.

> **Note:** Building extra roads never helps, since no road has a negative cost after its offer.

## Coming Up With The Solution

### Example 1: a triangle

Take roads of cost 3 and 7 along a line, and a third road of cost 10 closing the triangle with an offer of 8. The plain plan is 10. Forcing the third road gives 10 + 10 - 7 = 13, and after the offer 5.

**Why this example?** A road outside the cheapest plan becomes the best choice thanks to its offer.

### Brute force

Try every offer and build the cheapest tree again each time. With 20000 roads that is 400 million road checks, too slow.

### Optimal

Build the cheapest tree once with Kruskal. Forcing road j into it creates a loop, and the best repair drops the costliest road on the tree path between its ends. So the amount is `total + w - high - s`. To find `high` fast, join groups by size without path compression and store on each child the cost of the road that joined it. The forest stays shallow, and costs grow upward. Walk up from the end whose link is cheaper until the two meet.

## Writing The Solution

Read the input, call `bestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sponsor-road-discount-cheapest-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: looking only at offers of roads already in the cheapest plan.

**One forced edge costs its price minus the costliest edge it can replace.**
