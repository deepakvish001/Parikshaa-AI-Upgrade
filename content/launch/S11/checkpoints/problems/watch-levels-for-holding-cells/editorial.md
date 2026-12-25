## Problem

**Give every cell a level so that all orders hold and the cost of levels plus corridors is smallest.**

```text
Input     Output
2 3 1 1   9
9 6 0
1 7 20
1 2 2
1 2 1
```

Levels 3 and 2 cost 0 and 7. The corridor adds 2 times 1. The total is 9, and the order holds since 3 minus 2 is 1.

## Understand The Problem

- A level is `k-1` yes or no facts: at least 2, at least 3, and so on.
- A corridor pays `w` for every fact on which its two cells disagree.
- An order says: if `a` is at least `t`, then `b` is at least `t-d`.

> **Note:** Every price is paid exactly when two facts differ, or is a fixed price of one cell. This is what a cut can measure.

## Coming Up With The Solution

### Example 1: two cells that want opposite ends

Take k = 2. Cell 1 costs 0 then 5, cell 2 costs 5 then 0, and the corridor price is 3. Splitting them costs 0 + 0 + 3 = 3. Keeping both at level 1 costs 5, so the answer is 3.

**Why this example?** It shows that the best choice can pay a corridor on purpose.

### Brute force

Try all `k^n` choices. With 60 cells and 20 levels this is hopeless.

### Optimal

For each cell build a chain from the source through nodes "at least 2" up to "at least k" and on to the sink. The edge leaving node "at least t" carries the cost of level t. Cutting it means the level is t. Add huge backward edges so a chain is cut only once. A corridor becomes edges of capacity `w` both ways between equal nodes of its cells. An order becomes a huge edge from "a at least t" to "b at least t-d". The maximum flow is the answer, and a flow as large as the huge value means no choice exists.

## Writing The Solution

Read the input, call `quietestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:watch-levels-for-holding-cells-run]]

The time complexity is O(V² · E), V ≈ n·k, E ≈ (n + m + r)·k; far faster in practice and the extra space is O((n + m + r) · k).

Common mistake: forgetting the backward edges. Then the cut can be crossed twice and reports a cost no real choice has.

**When each variable picks a level and pairs pay for distance, build a chain per variable and cut.**
