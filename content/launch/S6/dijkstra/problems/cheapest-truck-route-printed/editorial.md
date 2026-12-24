## Problem

**Print the least toll route from town 1 to town n, with the given tie rules.**

```text
Input   Output
5 6     8
1 2 2   1 2 5
2 5 6
1 3 3
3 4 1
4 5 4
1 5 9
```

Two routes cost 8. The one through town 2 has two highways, so it wins. The direct highway costs 9 and loses on toll.

## Understand The Problem

- The toll is checked first, the number of highways second.
- The last tie is decided from the end of the route backwards.
- With no route, only `-1` is printed.

> **Note:** All tolls are positive, so every town that can come before `v` is taken from the heap before `v`.

## Coming Up With The Solution

### Example 1: two routes of equal toll

Take 4 towns with highways 1-3 for 1, 3-4 for 2, 1-2 for 2 and 2-4 for 1. Both routes cost 3 and have two highways. The town before 4 is 2 or 3, so we take 2. The route is 1, 2, 4.

**Why this example?** The heap takes town 3 first, so a program that keeps the first parent would print 1, 3, 4.

### Brute force

Improve the triple of each town over all highways until nothing changes. A long line needs about 20000 rounds.

### Optimal

Run Dijkstra. When the toll of `v` improves, store its highway count and parent. When the toll is equal, replace them only if the pair (count, parent) is smaller. All candidates for the parent are settled before `v`, so the final choice is correct. Then follow parents from n back to 1.

## Writing The Solution

Read the input, call `routeSheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-truck-route-printed-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: updating the parent only on a strictly smaller toll, which ignores both tie rules.

**A shortest path is rebuilt from parents, and ties belong in the parent update.**
