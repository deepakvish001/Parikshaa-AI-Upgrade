## Problem

**Count the different hanging shapes over all hook beads, and the beads whose shape is unique.**

```text
Input     Output
4         2 0
1 2 2 1
1 2
2 3
3 4
```

The line 1-2-2-1 reads the same from both sides, so the two ends give one look and the two middle beads give another.

## Understand The Problem

- Children have no order.
- Colours matter at every level.
- Two beads give one look when some colour keeping renaming of the pendant moves one to the other.

> **Note:** The question is about groups of beads that play the same role in the tree.

## Coming Up With The Solution

### Example 1: two arms of different lengths

Take a line of three beads of colour 1. The middle is bead 2. Its two children are leaves with the same part number, and both have a parent with the same look, so they share a look. Bead 2 has its own. The answer is 2 looks and 1 lone bead.

**Why this example?** It shows that equal parts under the same parent are one look.

### Brute force

Hang the pendant from each bead and compare full shapes. That is quadratic, too slow for 50000 beads.

### Optimal

Every renaming keeps the centre of the tree, found by peeling leaves. If there are two centres, put an extra point on the wire between them, so there is one root. Going upward, number each part by its colour and the sorted numbers of its children, so equal numbers mean equal shapes. Going downward, a bead's final number comes from its parent's final number and its own part number. Two beads match only if their whole paths from the centre match, and then the parts hanging off the path can be swapped. Count how often each final number occurs.

## Writing The Solution

Read the input, call `hookDesigns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pendant-hook-bead-designs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: rooting at bead 1, or at only one of two centres, or comparing only subtree shapes without the path.

**Root a tree at its centre and symmetry becomes comparing small numbers.**
