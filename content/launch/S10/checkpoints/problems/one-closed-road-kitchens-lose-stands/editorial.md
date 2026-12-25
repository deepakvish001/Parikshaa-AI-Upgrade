## Problem

**Find the road whose closure cuts off the most kitchen and stand pairs.**

```text
Input     Output
7 8       5 4
KK.S.SS
1 2
2 3
3 1
3 4
3 5
5 6
6 5
6 7
```

Only roads 4, 5 and 8 have no way round. Road 5 separates 2 kitchens from 2 stands, which gives 4 pairs.

## Understand The Problem

- A road with another way round cuts nothing.
- Kitchens and stands can be on either side of a bridge.
- Parallel roads protect each other.

> **Note:** Ties go to the smallest road number, not to the first road met in the walk.

## Coming Up With The Solution

### Example 1: a short line with a side ring

Take junctions `K K S` in a line: roads 1-2 and 2-3. Closing 1-2 leaves one kitchen apart from the stand, 1 pair. Closing 2-3 cuts both kitchens from it, 2 pairs.

**Why this example?** It shows that the side sizes matter, not just being a bridge.

### Brute force

Close each road and search again. That is m times n+m, billions of steps.

### Optimal

Walk depth first and give each junction a visit number. Keep for it the smallest number reachable from its subtree without the road that led there. If that number is larger than the parent's, the road is a bridge. Add up kitchens and stands on the way back, and use k(S−s)+(K−k)s.

## Writing The Solution

Read the input, call `worstRoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-closed-road-kitchens-lose-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping every road back to the parent junction, which treats a double road as one road.

**A bridge splits the graph into the subtree and the rest, so subtree counts answer everything.**
