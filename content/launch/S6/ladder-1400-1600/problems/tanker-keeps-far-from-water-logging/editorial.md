## Problem

**Find the largest safety of a dry route from corner to corner, and the fewest moves at that safety.**

```text
Input   Output
3 3     1 4
...
.W.
...
```

Every route must pass next to the middle water cell or along the border, where some cell is one step from it, so the safety is 1 and the shortest route has 4 moves.

## Understand The Problem

- The gap ignores which cells are dry; it is a plain step distance to water.
- The route itself may only use dry cells.
- Safety comes first, length second.

> **Note:** A longer route with a larger safety beats a shorter one.

## Coming Up With The Solution

### Example 1: a single row with water at one end

Take one row `W....`. The gaps are 0, 1, 2, 3, 4, and the first cell is water, so there is no route and the answer is `-1 -1`. Now take the row `.....` with a second row of `....W` below it. The end cell of the top row is next to the water, so no route ending there can be safer than 1.

**Why this example?** It shows that both end cells limit the safety.

### Brute force

Measure every cell against every water cell, then try safety values from large to small. With half of 90000 cells under water the first step alone is about 4 billion checks.

### Optimal

Put all water cells in the queue at distance 0 and run one breadth-first search; this gives every gap. For a fixed `k`, keep only cells with gap at least `k` and search from the start; this tells whether a route exists and its fewest moves. A route that works for `k` also works for every smaller `k`, so binary search the largest one. The moves found at that `k` are the answer.

## Writing The Solution

Read the input, call `safestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tanker-keeps-far-from-water-lo-run]]

The time complexity is O(r·c·log(r + c)) and the extra space is O(r·c).

Common mistake: minimising the moves first and reading the safety of that one route.

**When the goal is the best worst cell, test a threshold and binary search it.**
