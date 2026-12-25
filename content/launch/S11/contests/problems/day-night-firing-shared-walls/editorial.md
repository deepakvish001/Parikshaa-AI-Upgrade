## Problem

**Give every chamber a shift so that firing, wall and corner costs together are smallest.**

```text
Input   Output
2 2     10
1 1
1 1
4 4
4 4
3
3
3 3
1
```

With shifts like a chess board, no wall has the same shift on both sides, and chambers on a diagonal agree. Only the firing costs remain, 1 + 1 + 4 + 4 = 10.

## Understand The Problem

- A wall charges when its two chambers agree.
- A corner charges once for each diagonal pair that disagrees, so up to twice.
- Every table has its own size.

> **Note:** Walls and corners want different things, so no chamber can be decided alone.

## Coming Up With The Solution

### Example 1: two chambers and one wall

Let chamber P cost 2 by day and 6 by night, chamber Q cost 3 and 4, and their wall 5. Both by day is 10, both by night 15, P day with Q night 6, and P night with Q day 9. The best is 6.

**Why this example?** It shows that a wall can make a chamber take its dearer shift.

### Brute force

Try all plans. With 900 chambers there are 2 to the power 900 of them.

### Optimal

A cut between a source side and a sink side can charge for a pair only when the two are apart. Walls charge for agreeing. Colour the grid like a chess board and let the side mean day on white cells but night on black cells. Side neighbours have two colours, so agreeing now means being apart. Diagonal neighbours share a colour, so nothing changes for them. Put each chamber's firing costs on edges to source and sink, each pair cost on a two-way edge, and take the maximum flow.

## Writing The Solution

Read the input, call `cheapestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:day-night-firing-shared-walls-run]]

The time complexity is O(V^2 · E) at most with Dinic, V = R·C and the extra space is O(R·C).

Common mistake: making the pair edges one-way, or trying to fix chambers one at a time.

**When a pair pays for being equal on a bipartite graph, flip one side.**
