## Problem

**Print the total water of all ponds on a route or one canal away from it, while single ponds change.**

```text
Input              Output
7 7                103
1 1 2 2 3 3        201
1 2 4 8 16 32 64   174
2 1 7              110
1 2 100
2 7 1
1 6 5
2 1 7
1 7 0
2 1 7
```

The route 1 to 7 has side junctions 2 and 6. Those five ponds give 103, and later changes to junctions 2, 6 and 7 move the total.

## Understand The Problem

- A pond counts once even if two route junctions touch it.
- One canal away means joined directly to a route junction, above or beside it.
- An update replaces the amount, it does not add to it.

> **Note:** A junction can have thousands of neighbours, so visiting them in each query is too slow.

## Coming Up With The Solution

### Example 1: a short route with a side canal

Take junctions 2, 3 and 4 under 1, and junction 5 under 2, with ponds 1, 2, 3, 4, 5. For the route 3 to 4, the junctions are 3, 1, 4, and the only other neighbour is 2, so the answer is 1 + 2 + 3 + 4 = 10. Junction 5 is two canals away.

**Why this example?** It shows that a side junction counts, but what hangs below it does not.

### Brute force

Mark the route and then every neighbour, and add. This is up to 30000 steps for each of 30000 queries.

### Optimal

Use heavy chains. Each junction has at most one heavy child, and all its other children are light. Store at its position its own pond plus the ponds of its light children. A pond change then updates its own position and, if the junction is light, its parent's position. A Fenwick tree sums a chain block, and this covers the route junctions with all their light neighbours. Four corrections remain. The heavy child below the deepest junction of each block is missing, so add it. The parent of the highest junction is missing, so add it. The top of every climbed block is a light child of a route junction, so it was counted twice and must be subtracted. Heavy neighbours inside a block are on the route already.

## Writing The Solution

Read the input, call `waterNearRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pond-water-on-and-beside-route-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: forgetting that a climbed chain top sits both in its block and in its parent's light sum.

**A node's light children can be summed at the parent, and the single heavy child can be handled by hand.**
