## Problem

**Choose the on cells with the largest score of values, side penalties and corner bonuses.**

```text
Input     Output
2 2 3 4   14
5 2
1 5
```

The two cells on a diagonal collect both values and one bonus, and no side penalty.

## Understand The Problem

- A side joins a white cell and a black cell of a chess board.
- A corner joins two cells of the same colour.
- A negative cell can still be worth it when it brings several bonuses.

> **Note:** The limits of 40 by 40 rule out trying row patterns.

## Coming Up With The Solution

### Example 1: a small square

Take a 2 by 2 panel with all values 1, P = 5 and Q = 10. Two cells of one diagonal give 1 + 1 + 10 = 12. All four give 4 - 20 + 20 = 4. The best is 12.

**Why this example?** It shows that the best set follows diagonals and not rows.

### Brute force

Try every set of cells. That is 2^1600 sets on the largest panel.

### Optimal

A minimum cut handles costs that are paid when one node is on the source side and another is not. A bonus for two on cells has this form: Q xy = Qx - Qx(1 - y). A penalty for two on cells does not. But for a side pair we may replace one cell's choice x by 1 - y, and then P x (1 - y) is a cut cost. So on black cells the node means "off". Side pairs always join the two colours, so all of them turn into cut costs. Corner pairs join equal colours, so flipping both keeps them a bonus. Each cell's value and the left-over terms go to edges from the source or to the sink. The score is minus the sum of the fixed part and the cut.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radar-panel-neighbours-clash-a-run]]

The time complexity is polynomial, one maximum flow on h·w nodes and about 5·h·w edges and the extra space is O(h · w).

Common mistake: flipping the cells and forgetting the constant and single-cell terms that the flip creates.

**When the bad pairs form a two-colour pattern, flip one colour.**
