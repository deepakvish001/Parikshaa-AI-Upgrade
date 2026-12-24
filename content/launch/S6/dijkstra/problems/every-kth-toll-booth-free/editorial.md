## Problem

**Find the least money from city 1 to city n when every k-th booth of the trip is free.**

```text
Input    Output
4 4 2    5
1 2 3
2 3 10
3 4 2
1 3 8
```

The route through cities 2 and 3 pays 3, gets the second booth free and pays 2, so 5.

## Understand The Problem

- The count of booths runs over the whole trip, and repeated highways count again.
- Only every k-th booth is free, not the most expensive one.
- The end can be reached with any count.

> **Note:** The walk may go back and forth on purpose, to make a free booth fall on a costly highway.

## Coming Up With The Solution

### Example 1: paying small tolls to reach a free big one

Take k equal to 3, with highways 1-2 for 2 and 2-3 for 90. Going straight costs 92. Going 1-2-1-2-3 pays 2, 2, free, 2, then 90, which is worse. But 1-2-1-2-1-2-3 pays 2, 2, 0, 2, 2, 0, which makes the sixth booth free and costs 8.

**Why this example?** It shows that a shortest route on cities alone is not enough, and that the count decides where the free booth falls.

### Brute force

Keep a cost for each (city, count) and improve over all highways until nothing changes.

### Optimal

Make the state (city, booths since the last free one), with k counts. A move from count c goes to count c+1 mod k. It costs 0 when c is k-1, otherwise the toll. All costs are not negative, so Dijkstra works on these n times k states. The answer is the smallest of the k values at city n.

## Writing The Solution

Read the input, call `cheapestWithCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-kth-toll-booth-free-run]]

The time complexity is O((n + m) · k · log(m · k)) and the extra space is O(n · k + m).

Common mistake: keeping one best value per city, which throws away a slightly costlier state with a better count.

**When the price depends on history, put that history in the state.**
