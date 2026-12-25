## Problem

**Colour two facing rows of stalls so that awning costs plus fines for equal colours are as small as possible.**

```text
Input   Output
2 2 3   10
1 2
6 5
1 3
4 3
1 1 5
2 1 2
2 2 4
```

The north stalls take red for 1 and 2. The south stalls take blue for 4 and 3. Every crossing joins red and blue, so no fine is paid and the total is 10.

## Understand The Problem

- Each stall has two prices.
- A fine is paid only when both ends of a crossing look the same.
- All crossings go from north to south.

> **Note:** Choices are linked through chains of crossings, so no stall can be decided alone.

## Coming Up With The Solution

### Example 1: one crossing that is cheaper to pay

Take one north and one south stall. Red costs 2 and blue costs 7 for both, with one crossing fined 4. Two reds cost 2 + 2 + 4 = 8. One red and one blue cost 9. So paying the fine wins.

**Why this example?** Sometimes a fine is better than a dearer awning, and the method must weigh both.

### Brute force

Try all colourings. With 400 stalls this is impossible.

### Optimal

A minimum cut splits points into the source side and the sink side and charges for edges that cross. It charges for differences, but we fine equal colours. All crossings join north to south, so read the sides differently: source side means red in the north and blue in the south. Now equal colours means different sides. Put each colour price on the edge that is cut in that case, give each crossing capacity `c` in both directions, and the minimum cut is the answer. Find it with Dinic's maximum flow.

## Writing The Solution

Read the input, call `cheapestAwnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:facing-stalls-awning-two-colou-run]]

The time complexity is O((p + q)^2 · (p + q + m)) and the extra space is O(p + q + m).

Common mistake: forgetting to swap the two prices in the south row, or adding the crossing edge in one direction only.

**In a bipartite graph, flipping one side turns "same is bad" into "different is bad".**
