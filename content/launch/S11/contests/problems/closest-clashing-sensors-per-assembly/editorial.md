## Problem

**For every subtree, find the closest pair of nodes whose frequencies differ by at most K.**

```text
Input               Output
6 2                 2 2 -1 -1 -1 -1
50 30 31 10 11 70
1 1 2 2 3
```

Module 2 finds its two children with frequencies 10 and 11. The root also sees modules 2 and 3, again 2 cables apart.

## Understand The Problem

- A pair of the assembly of `v` is inside one child, or passes through `v`.
- Through `v`, the distance is `depth[x] + depth[y] - 2·depth[v]`.
- So for each `x` only the shallowest partner in a frequency range is needed.

> **Note:** The value of `v` is also never larger than the value of any of its children.

## Coming Up With The Solution

### Example 1: a farther frequency sits higher

Take K = 5. A side holds frequency 104 at depth 1 and 102 at depth 3. A new module with 101 arrives. The nearest frequency is 102, but 104 is also within 5 and is much shallower, so it gives the shorter cable.

**Why this example?** It shows that a sorted set with predecessor and successor is not enough; a range minimum is needed.

### Brute force

Compare every pair of modules in every assembly. A chain of 50000 modules has over a billion pairs.

### Optimal

Walk the modules from `n` down to 1, so children come before parents. Each assembly keeps a dynamic segment tree over the frequencies that stores the smallest depth, and a list of its modules. When a child joins its parent, keep the larger of the two, and for every module `x` of the smaller one ask the larger for the smallest depth in `[f[x] - K, f[x] + K]`. Then merge. When `v` itself is added, query it first. Each module moves to a list at least twice as large, so at most log n times. Pairs from the same side give distances that are too long, so they never harm the minimum.

## Writing The Solution

Read the input, call `closestClash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closest-clashing-sensors-per-a-run]]

The time complexity is O(n log² n) and the extra space is O(n log n).

Common mistake: looking only at the closest frequency on each side. The best partner is the shallowest one in the whole range.

**Merge small into large, and ask a range question instead of a neighbour question.**
