## Problem

**Find the most tanks on a route where every step goes to a height greater by at least 1 and at most d.**

```text
Input   Output
5 2     4
5 2 3
4 4 0
7 0 5
1 0 0
8 0 0
```

The route 4, 5, 7, 8 climbs from the left child through the root to the right side, with steps 1, 2 and 1.

## Understand The Problem

- A route is a path in the tree, so it may turn once at its tank nearest to the root.
- Every step must rise by 1 to `d`; equal heights do not count.
- A single tank already counts as 1.

> **Note:** Read the route from its lowest end. One side of the turning tank falls when seen from it, the other side rises.

## Coming Up With The Solution

### Example 1: one turn

Take a root of height 5 with children of heights 3 and 7, and d = 2. From the root one side falls by 2 and the other rises by 2, so the route 3, 5, 7 has 3 tanks.

**Why this example?** It needs both sides of the same tank, and they can be on either child.

### Brute force

Start at every tank and follow all climbing pipes. On a long climbing line this takes hundreds of millions of steps.

### Optimal

Let `up[u]` be the longest chain going down from `u` with rising heights, and `down[u]` with falling heights. A child adds to `up` if it is 1 to d higher, and to `down` if it is 1 to d lower. The best route with top `u` has `up[u] + down[u] - 1` tanks. Children have larger numbers, so loop from n down to 1.

## Writing The Solution

Read the input, call `longestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hill-pipeline-longest-rising-r-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at routes that go downwards.

**A tree path is two downward chains that meet at its top node.**
