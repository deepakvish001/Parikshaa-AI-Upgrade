## Problem

**Grow a tree by second-order gain in which every value stays inside the range its ancestors leave it.**

```text
Input             Output
1                 3
4 2 5 0.0 0.5 2   0.000000 4.500000 6.500000 6.500000 4.500000
1 0
1 1 0 1
1 2 -5 1
2 1 -6 1
2 2 -7 1
1 1
1 2
2 1
2 2
0 9
```

Rain cuts first and puts a wall at 4.5. The group with rain 1 and soil 2 would like 5, but then it could pass a wetter field, so it answers 4.5.

## Understand The Problem

- A leaf's best allowed value is the free one pulled to the nearest wall.
- Only cuts on held features make new walls; all cuts pass the old ones on.
- The range of a node is used for all three losses of a gain.

> **Note:** Checking each cut alone is not enough. A later cut on soil can lift a dry group above the wet side, and no single cut looks wrong.

## Coming Up With The Solution

### Example 1: a node between two walls

A node has range [2, 6], λ = 0. One side has G = -16, H = 2: it wants 8 and gets 6. Its loss is -16 · 6 + 0.5 · 2 · 36 = -60, not the free -64.

**Why this example?** It shows why the short gain formula promises more than the leaf can give.

### Brute force

For each node and cut point, build both lists of rows and add them up again. With 5000 rows and 8 features one node alone costs about 200 million steps.

### Optimal

Sort all columns of a node once. Running sums give G and H on the left of every cut; the right side is the rest. Clip both values, compute the full loss, hide the forbidden cuts and take the best. Children get their rows with their range.

## Writing The Solution

Read the input, call `rising_tree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(depth · d · n log n) and the extra space is O(n · d).

Common mistake: Giving children an open range again after a cut on a free feature.

**The cut keeps order between two children; the wall keeps it for all their descendants.**
