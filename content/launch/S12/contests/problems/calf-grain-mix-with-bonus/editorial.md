## Problem

**For each day, find the smallest price of 1 kg of mix, minus the bonus, with protein in the range.**

```text
Input    Output
3 3      2 1
0 10     8 1
4 2      -5 1
10 20
0 10 0
6 7 0
2 3 3
```

The grains are the points (0, 10), (4, 2) and (10, 20). Day 2 needs protein 6 or 7. On the line from (4, 2) to (10, 20) the price grows by 3 a unit, so protein 6 costs 8.

## Understand The Problem

- A mix is a point between the grains it uses.
- The bonus `s` lowers the cost by `s` for each unit of protein.
- The answer is an exact fraction.

> **Note:** A mix of more than two grains is never needed to get the lowest price.

## Coming Up With The Solution

### Example 1: a grain that is never worth buying

Take grains (0, 0), (5, 100) and (10, 10). Half of grain 1 and half of grain 3 give protein 5 for a price of 5, far below 100. So the middle grain is never used.

**Why this example?** It shows that only the lower outline of the points matters.

### Brute force

For every day try all pairs of grains. That is about 10^15 steps at the largest size.

### Optimal

The cheapest price for each protein value is the lower convex hull of the points. The cost is that price minus `s · t`, still a convex shape. It falls while the edge slope is below `s`, so binary search the first edge with slope at least `s`. Then move that corner to the nearest protein inside the range, and interpolate on its edge with integers.

## Writing The Solution

Read the input, call `cheapestMix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calf-grain-mix-with-bonus-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: choosing the protein from the prices alone and subtracting the bonus at the end.

**Mixtures of two numbers live on a convex hull, and a linear bonus only picks a different corner.**
