## Problem

**Choose the last part and the order of work to keep the table as small as possible.**

```text
Input   Output
4       11 3
5 2
8 3
4 4
6 1
1 2
2 3
2 4
```

Part 4 folds to almost nothing but needs 6 while open, so it goes first. With part 3 last, the busiest moment is stitching part 2.

## Understand The Problem

- A child's whole subtree is finished before the next child starts.
- After stitching a part, only its folded size stays.
- The last part matters: the same tree can need more or less table.

> **Note:** A child with a large peak but a small fold should go early.

## Coming Up With The Solution

### Example 1: two children

Children A (peak 9, fold 8) and B (peak 8, fold 1). A first needs max(9, 8 + 8) = 16. B first needs max(8, 1 + 9) = 10.

**Why this example?** The larger peak is not the one to start with.

### Brute force

For every last part, try every order of children at every part. The count explodes with a few children.

### Optimal

An exchange of two neighbours shows that children go by `peak - g`, largest first. Then `peak(v) = max(g of earlier children + peak_i, all g + w[v])`. Root the tree once and compute peaks upwards. Going down, every part knows all neighbour sides; sort them, keep prefix and suffix maxima of `held + peak`, and drop one neighbour in constant time (later terms shrink by its fold) to get the side towards that child.

## Writing The Solution

Read the input, call `bestLastPart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-garment-last-part-table-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: recomputing the tree for every root, or forgetting that dropping a child also lowers the terms after it.

**When every root is asked, compute both directions of each edge once.**
