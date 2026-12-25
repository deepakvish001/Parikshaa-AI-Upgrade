## Problem

**For each plan, find the pole reached after `k` lines from `u` towards `v` in the changed grid.**

```text
Input         Output
6 4           6
1 1 2 2 3     -1
2 5 6 4 1 3   5
2 4 5 4 1 1   -1
3 4 1 4 5 2
3 6 4 1 6 5
```

The first plan cuts pole 2 and its children from pole 1, and joins 5 to 6. The route from 4 to 1 now goes down the cable, and its third line leads to pole 6.

## Understand The Problem

- `x` names the removed line: the one from `x` to `parent[x]`.
- The spare cable may be useless, or may just put the old line back.
- `k = 0` means the pole `u` itself, if a route to `v` exists.

> **Note:** The poles below `x` form one piece after the cut, and all other poles form the second piece.

## Coming Up With The Solution

### Example 1: a chain of four poles, closed from the far end

Poles 1-2-3-4 in a chain. Cut above pole 3 and add a cable from 4 to 1. Walk from 2 to 3. The route is `2, 1, 4, 3`: one old line, the cable, one old line. So `k = 2` gives pole 4.

**Why this example?** The walk first goes away from where `v` used to be. This shows that the old distance is of no use here.

### Brute force

Build the changed grid for each plan and search it. That costs `n` steps a plan, about 600 million in all.

### Optimal

A pole is below `x` when its ancestor at depth of `x` is `x`, which binary lifting finds fast. If `u` and `v` are on the same side, the old path is still there. Otherwise the cable ends must be on different sides. Take the end on the side of `u`, walk the old path to it, cross, and walk from the other end. To get the `k`-th pole of a tree path, find the lowest common ancestor, then climb from `u`, or climb from `v` by the remaining distance.

## Writing The Solution

Read the input, call `poleAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spare-cable-after-line-cut-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: assuming that `a` is on the side of `u`. The two ends can come in either order.

**One cut and one new cable only split a route into two old tree paths.**
