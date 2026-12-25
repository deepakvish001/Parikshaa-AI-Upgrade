## Problem

**Keep the outflow of every junction answerable while springs and sluice limits change.**

```text
Input               Output
5 8                 10
1 1 2 2             3
1 2 3 4 5           11
100 6 100 100 100   8
3 1                 0
3 3
1 4 0
2 2 20
3 1
2 1 8
3 1
3 4
```

Junction 2 receives 9 and has 2 of its own, but its sluice passes 6. So the headworks gives 10. The later changes move it to 11 and then 8.

## Understand The Problem

- The outflow includes the spring of `v` itself and everything arriving from below.
- The limit `cap[v]` applies to the total.
- Spilled water never comes back.

> **Note:** A change can be swallowed by a full sluice above it, so differences often become zero.

## Coming Up With The Solution

### Example 1: a limit that hides a change

Take a line 1, 2, 3 with springs 1, 1, 1 and limits 10, 3, 10. Junction 3 sends 1, junction 2 sends 2, junction 1 gives 3. Raise spring 3 to 8: junction 2 is cut at 3, so junction 1 gives 4, not 10.

**Why this example?** It shows that outflows are not plain sums, so a change cannot just be added along the path.

### Brute force

Recompute all outflows from the leaves for each question. That is 20000 steps for each of 20000 queries. Climbing from v one junction at a time is as bad on a long line.

### Optimal

Split the tree into heavy chains. At junction v, let y be the outflow of its heavy child and let a be its spring plus the outflows of its light children. Its outflow is min(cap, y + a). Applying one such step after another gives again a step of this kind: the adds sum, and the limit is the smaller of the upper limit and the lower limit plus the upper add. So a segment tree over the chain order stores compositions, and the outflow of v is the composition from v to the bottom of its chain applied to 0. After a change, update the leaf, recompute the outflow of the chain's top, and add the difference to the light sum of its parent. Repeat there. Only about log n light edges lie above any junction, and you can stop when the difference is zero.

## Writing The Solution

Read the input, call `sluiceOutflow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:headworks-inflow-with-limited-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: replacing the parent's light sum by one child's value instead of adding the difference.

**When a tree DP is a composable function of one child, heavy chains make it dynamic.**
