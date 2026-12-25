## Problem

**For every pair of end stations find the fewest stations that two runs from the depot must share, and add these numbers up.**

```text
Input   Output
6 6     3
1 2
1 3
2 4
3 4
4 5
4 6
```

Station 4 can be reached through 2 or through 3, but 5 and 6 only through 4. So 4 is shared by the three pairs among 4, 5 and 6, and nothing else is ever forced.

## Understand The Problem

- An end station can be shared too: on a line, the run to `b` may pass through `a`.
- The depot is not counted.
- Links are one-way and no run comes back, so each run is a simple path.

> **Note:** Call station `v` **forced** for `a` if every run to `a` passes `v`. Station `a` is forced for itself.

## Coming Up With The Solution

### Example 1: a line with one shortcut

Take links 1-2, 2-3, 3-4 and 1-3. Station 3 can skip 2, so 2 is forced only for itself. Station 3 is forced for 3 and 4. The pair 3, 4 shares one station, the other pairs none. The answer is 1.

**Why this example?** Station 2 lies on a run to 3 and to 4 and is still never needed.

### Brute force

List all runs to all stations and compare them pair by pair. Their number grows exponentially.

### Optimal

A station forced for both ends must be shared. The others can all be avoided: between two forced stations that follow each other no single station blocks the way, so two separate runs exist. So `s(a, b)` is the number of stations forced for both. Forced stations form a tree. Go through the stations in travel order: the parent of `v` is the lowest common ancestor of all stations with a link into `v`. Then station `v` is forced exactly for its subtree and gives `size · (size - 1) / 2` pairs.

## Writing The Solution

Read the input, call `sharedStations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-trains-fewest-shared-stati-run]]

The time complexity is O((n + m) · log n) and the extra space is O(n + m).

Common mistake: looking only at shortest runs. A longer run may be the one that avoids a station.

**The least overlap of two paths is what dominates both ends, so count pairs in subtrees of the dominator tree.**
