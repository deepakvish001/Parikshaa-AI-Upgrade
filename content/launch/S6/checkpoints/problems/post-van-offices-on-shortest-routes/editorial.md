## Problem

**Count the offices that lie on at least one shortest route, and those that lie on all of them.**

```text
Input   Output
6 6     3 5 3
1 2
1 3
2 4
3 4
4 6
2 5
```

Routes 1, 2, 4, 6 and 1, 3, 4, 6 are both shortest. So 1, 2, 3, 4 and 6 are possible, while 2 and 3 are not certain.

## Understand The Problem

- All roads count 1.
- Offices 1 and n are on every route.
- A certain office is also possible.

> **Note:** On a shortest route the k-th office is exactly k roads from office 1. So every route uses one office of every distance.

## Coming Up With The Solution

### Example 1: a fork that joins again

Roads 1-2, 1-3, 2-4, 3-4 give D = 2. Offices 2 and 3 are both at distance 1, so neither is certain. Offices 1 and 4 are alone in their layers.

**Why this example?** It shows the layer rule: two offices at one distance means there is a choice.

### Brute force

List every shortest route and compare them. The number of routes can grow without limit for any practical purpose.

### Optimal

Run a BFS from office 1 and another from office n. Let `D` be the distance between them. Office `v` is possible when `start[v] + stop[v] = D`. Count these offices by `start[v]`. Every shortest route goes through the distances 0, 1, ..., D, one office each. So if a distance has only one possible office, every route must use it. If office n is not reached, print `-1 0 0`.

## Writing The Solution

Read the input, call `routeOffices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-van-offices-on-shortest-r-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting every office with a small distance, including dead ends that do not reach office n in time.

**Two searches from both ends tell you what lies on the shortest paths.**
