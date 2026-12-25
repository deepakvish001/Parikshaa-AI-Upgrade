## Problem

**Report the head's final state for chosen stretches, while stretches get recoloured.**

```text
Input       Output
4 4 2       0
1 0 0       1
0 1 1       0
RGBR
2 1 4 0
1 2 3 GRB
2 1 4 0
2 2 3 1
```

Red knots flip the state. The counts of red are 2, then 3, then 1 inside knots 2 to 3, which gives the answers 0, 1 and 0.

## Understand The Problem

- The table is the whole behaviour of the head.
- A type `1` order changes the border for good.
- A type `2` order only reads.

> **Note:** The head's result for a stretch cannot be updated from its old result alone after a recolouring, since other knots are now red.

## Coming Up With The Solution

### Example 1: two halves

Say the left half sends state 0 to 2, and the right half sends state 2 to 1. Then the whole sends 0 to 1. Doing this for every start state combines two maps.

**Why this example?** It shows why maps, not single states, are stored.

### Brute force

Recolour and read knot by knot. That is up to 30000 knots for each of 30000 orders, 900 million steps.

### Optimal

A node keeps, for each of the 6 renamings, the map of at most 8 states. A parent is left map then right map, one renaming at a time. A recolouring `p` on a whole node changes its entry for renaming `v` into the old entry for `v` after `p`, so the six entries are only shuffled. The same `p` is added to the node's waiting tag, applied after the earlier one, and pushed down when needed. A question walks the pieces of the range from left to right, feeding the state along.

## Writing The Solution

Read the input, call `runHead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:border-loom-head-dye-vat-swaps-run]]

The time complexity is O((n + q log n) · 6 s) and the extra space is O(6 n s).

Common mistake: composing renamings in the wrong order: swaps of three colours do not commute.

**If an update has only a few possible forms, store the answer under all of them.**
