## Problem

**Among the cheapest connecting plans, find the one with the fewest private roads.**

```text
Input     Output
4 5       10 1
1 2 3 1
1 2 3 0
2 3 5 1
3 4 2 1
1 3 5 0
```

The private road 3-4 of cost 2 is the only cheap link to village 4. At cost 3 both roads join 1 and 2, and the panchayat one is taken. At cost 5 the panchayat road finishes the job.

## Understand The Problem

- Cost comes first, the private count second.
- Two villages may have both kinds of road.
- With no connected plan print only `-1`.

> **Note:** A panchayat road that costs one rupee more never beats a private road.

## Coming Up With The Solution

### Example 1: a triangle of equal costs

Take roads 1-2 cost 4 private, 2-3 cost 4 panchayat and 1-3 cost 4 panchayat. All plans cost 8. Looking at the panchayat roads first keeps 2-3 and 1-3, so the private count is 0.

**Why this example?** All costs are equal, so only the tie rule decides the answer.

### Brute force

Grow from village 1, scanning all roads for the smallest (cost, type) pair each time: O(n · m).

### Optimal

In the usual greedy, roads of the same cost can be handled in any order and the total stays the same. They connect the same groups whatever the order. What changes is which of them are kept. To keep as many panchayat roads as possible, look at them first inside every cost. So sort by the pair (cost, type) and run the greedy with a disjoint set.

## Writing The Solution

Read the input, call `bestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-repair-fewest-private-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: sorting by type first. That takes an expensive panchayat road before a cheap private one and raises the total.

**A second wish becomes the second key of the sort.**
