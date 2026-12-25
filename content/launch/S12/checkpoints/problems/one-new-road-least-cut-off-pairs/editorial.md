## Problem

**Add one road so that the total risk is as small as possible, and count the best pairs.**

```text
Input   Output
6 6     5 6
1 2
2 3
3 1
1 4
4 5
4 6
```

Villages 1, 2 and 3 form a ring, and villages 5 and 6 hang under village 4. A new road can cover road 1-4 and only one of 4-5 and 4-6 when it starts in the ring, which removes 14 of 19. Joining 5 and 6 removes only 10.

## Understand The Problem

- A road has risk above 0 only if closing it splits the district: a bridge.
- If one side of a bridge has `s` villages, its risk is `s·(n−s)`.
- The new road itself is never a bridge, because the district was already connected.

> **Note:** Two roads between the same villages protect each other, so the search must skip the road it came by, not the village it came from.

## Coming Up With The Solution

### Example 1: a line with one side road

Take villages 1-2-3-4 in a line and village 5 joined to 2. The risks are 4 for road 1-2, 6 for 2-3, 4 for 3-4 and 4 for 2-5. The sum is 18. The heaviest path is 1 to 4 or 5 to 4, both of weight 14, so the answer is 4 and 2 pairs.

**Why this example?** The two best pairs share one end, and the best path is chosen by weight, not only by the number of roads.

### Brute force

Try every pair and close every road for it. With 50000 villages there are over a billion pairs, so this never finishes.

### Optimal

One depth-first search gives the bridges and the number of villages under every tree edge. A new road from a to b clears exactly the bridges on the tree path between them. So give bridges the weight `s·(n−s)` and other tree edges 0, and find the heaviest path. At each village, join the children one at a time: pair the new branch with everything seen before, then merge it. Each pair of villages is counted once, at the village where the two paths meet.

## Writing The Solution

Read the input, call `bestRoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-new-road-least-cut-off-pai-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent village instead of the parent road, which turns two parallel roads into a false bridge.

**Weights of 0 on safe edges let one tree pass count village pairs directly.**
