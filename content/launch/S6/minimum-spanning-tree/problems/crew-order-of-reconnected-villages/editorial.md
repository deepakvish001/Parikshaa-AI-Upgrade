## Problem

**Follow the crew's rule and report the order of villages and the money spent.**

```text
Input   Output
5 5 1   4 9
1 3 4   1 3 2 4
1 2 6
3 2 3
2 4 2
3 4 5
```

From village 1 the roads cost 4 and 6, so 3 comes first. Now the roads out cost 6, 3 and 5, so 2 is next. Then the road 2-4 of cost 2 wins. The total is 4 + 3 + 2 = 9.

## Understand The Problem

- The crew only builds from the reached region outwards.
- `k` counts the depot too.
- A tie is decided by the number of the new village, not of the old one.

> **Note:** A very cheap road far away cannot be used until the region touches it, so sorting all roads by cost gives the wrong order.

## Coming Up With The Solution

### Example 1: a cheap road behind a costly one

Start at 1 with roads 1-2 cost 8, 1-3 cost 9 and 2-4 cost 1. The only options are 8 and 9, so 2 comes first. Now 2-4 of cost 1 is open and 4 is reached. Then 3 at cost 9. The order is 1 2 4 3 with total 18.

**Why this example?** The cheapest road of all is not the first one built.

### Brute force

At each step scan all roads for the best one leaving the region: O(n · m), about 1.6 billion at the limits.

### Optimal

Keep the roads that leave the region in a min-heap as pairs (cost, far village). The smallest pair is exactly the crew's next choice, ties included. When it is popped, the village may already be reached through a cheaper road, so skip it. Otherwise mark it, add the cost, and push its roads. Each road enters the heap at most twice.

## Writing The Solution

Read the input, call `crewOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crew-order-of-reconnected-vill-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: using the distance from the depot as the heap key. That is the shortest path method, and it builds a different set of roads.

**In Prim the key is one edge; in Dijkstra it is the whole path.**
