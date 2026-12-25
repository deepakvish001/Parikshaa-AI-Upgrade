## Problem

**Find the fewest steps that bring both scouts to their flags together.**

```text
Input     Output
2 3 4     4
1 1 2 1
1 3 2 3
...
...
```

Asha moves from column 1 to column 3 and so does Bilal, 2 steps each. The rope of length 4 is never tight, so 4 steps are enough and fewer are impossible.

## Understand The Problem

- A step moves only one scout.
- The rope limits the sum of the row and column differences to `L`.
- The scouts never share a cell, so they cannot swap places head on.

> **Note:** Both flags must be held at the same moment. A scout may have to step off a flag to let the other pass.

## Coming Up With The Solution

### Example 1: a corridor with one side cell

Take a corridor of 5 cells with one extra cell above the third one. Asha is in cell 2 and Bilal in cell 3, and their flags are swapped. Bilal steps up into the extra cell, Asha walks past underneath, and Bilal comes down behind her.

**Why this example?** The shortest routes of the scouts alone cross each other. Only the pocket makes the swap possible.

### Brute force

Keep a table of pairs and improve it again and again until it stops changing. It visits every pair many times, too slow for long mazes.

### Optimal

Make one state from both cells. From a state, try 4 moves for each scout and keep those that stay free, apart and inside the rope. All moves cost 1, so a breadth first search finds the fewest steps. The rope allows at most 60 offsets for Bilal, so there are about 220000 states.

## Writing The Solution

Read the input, call `fewestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-scouts-tied-one-rope-run]]

The time complexity is O(R · C · L^2) and the extra space is O((R · C)^2) bytes, or O(R · C · L^2) with offsets.

Common mistake: finding each scout's path alone and adding the two lengths.

**When two movers limit each other, search over their pair.**
