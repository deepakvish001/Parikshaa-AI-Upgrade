## Problem

**Find the layer nearest to a trained one among all layers that respect every given rearrangement, and count its free numbers.**

```text
Input     Output
1         2 20.00000000
2 1 1 1   43.00000000
1 0       34.00000000
1 2
4 7
10 1
```

The swap ties 1 with 7 and 2 with 4. Any equal pair keeps the swap, and the means 4 and 3 are nearest.

## Understand The Problem

- The same move acts on the input trays and on the output trays.
- Inside a block nothing moves; its `a * b` numbers stay free.
- Keeping two moves means keeping every chain of them.

> **Note:** The same rule gives known layers. Turning a ring leaves one weight for each step: a convolution that wraps around. All orders leave two weights: one for the tray itself, one for the sum of the others.

## Coming Up With The Solution

### Example 1: three trays, two swaps

Swap 0-1 ties (0,2) with (1,2). Swap 1-2 ties (0,2) with (0,1). Going on, all six pairs of different trays are one family, and the three own pairs are another. Two free numbers, though each swap alone leaves five.

**Why this example?** Neither swap alone makes this family; only the chain does.

### Brute force

Build all rearrangements the moves can make, and average the table over them. Two moves on 12 trays can already make 479 million.

### Optimal

"Keeps the move" says $A_{m_i m_j} = A_{ij}$ for all pairs. So a layer is good exactly when it is constant on each family of linked pairs. Families do not share entries, so each is solved alone, and the constant with the least squared distance is the mean. Find families as connected parts of the pair graph, by labels that jump 1, 2, 4, ... steps.

## Writing The Solution

Read the input, call `keep_moves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 (g log n + a b)) a pass, few passes and the extra space is O(n^2 a b).

Common mistake: Repairing one move after the other. The second repair breaks the first, unless the moves happen to fit together.

**A symmetry is a list of equal entries; the nearest symmetric thing is the average over them.**
