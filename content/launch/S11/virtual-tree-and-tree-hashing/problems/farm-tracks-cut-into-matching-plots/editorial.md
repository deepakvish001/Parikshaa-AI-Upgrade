## Problem

**List every number of plots for which the tree can be cut into parts that are all the same rooted tree.**

```text
Input       Output
6           4
1 2 1 4 5   1 2 3 6
```

For plot size 3 the only branch of size 3 hangs at junction 4, so that track is closed. Both plots are lines from their gates.

## Understand The Problem

- Plots must be connected, so cutting tracks is the only freedom.
- A plot's root is its gate, the junction nearest the depot.
- `k` must divide `n`, because all plots have equally many junctions.

> **Note:** Order of branches never matters.

## Coming Up With The Solution

### Example 1: a split that has the sizes but not the shapes

Take 10 junctions and plot size 5. One plot is a gate with two children, each having one child. The other is a gate with two children, one of which has both grandchildren. Both have 1, 2 and 2 junctions per depth, but they do not match, so `k = 2` is not listed.

**Why this example?** Counting junctions per depth is not enough to identify a shape.

### Brute force

Try all `2^(n-1)` sets of closed tracks. That is only possible for tiny trees.

### Optimal

Fix the plot size `s`, a divisor of `n`. Look at a track with `m` junctions below it. Those junctions form whole plots plus, if the track is open, part of the plot above. So the track is closed exactly when `m` is a multiple of `s`, and the cutting is forced; it is valid when it makes `n/s` plots. Then hash each plot from the bottom: a junction's code is built from the sum of a mixed value of each open child's code, so child order does not matter. All gates must have the same code. There are at most 96 divisors below 30000, each costing one pass.

## Writing The Solution

Read the input, call `plotCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farm-tracks-cut-into-matching-run]]

The time complexity is O(n · d(n)), where d(n) is the number of divisors of n and the extra space is O(n).

Common mistake: a hash that depends on the order in which children arrive, such as a rolling hash without sorting.

**When the cut is forced, only the comparison is left: hash it, ignoring child order.**
