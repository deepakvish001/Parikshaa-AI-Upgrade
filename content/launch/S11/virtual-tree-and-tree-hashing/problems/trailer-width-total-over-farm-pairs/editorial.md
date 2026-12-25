## Problem

**For each group, add the narrowest width of the route over every pair of its farms.**

```text
Input     Output
5 3       7
1 2 5     2
2 3 2     0
2 4 8
4 5 3
3 3 4 5
2 1 3
1 2
```

In group 1 the track of width 2 separates farm 3 from farms 4 and 5, so two pairs get 2. The pair 4 and 5 is held by the track of width 3, so the sum is 7.

## Understand The Problem

- A pair counts once, not twice.
- The value of a pair is a minimum over its route, not a sum.
- Junctions on a route need not belong to the group.

> **Note:** A group of `k` farms has about `k²/2` pairs, far too many to look at when `k` is 30000.

## Coming Up With The Solution

### Example 1: a narrow neck

Farms stand at the ends of a path with widths 9, 8, 1, 7. Take farms at junctions 1, 2, 4 and 5. The pair 1 and 2 gets 9, the pair 4 and 5 gets 7, and all four pairs across the track of width 1 get 1. The sum is 20.

**Why this example?** One narrow track decides most pairs, so it pays to count pairs per track.

### Brute force

From every farm walk the tree and keep the narrowest width. That is `k · n` steps for one group.

### Optimal

Count, for each width, the pairs that it limits. First shrink the tree: sort the farms by entry time and add the lowest common ancestor of each two neighbours. Give each edge of this small tree the minimum width of its path, found with binary lifting. Now sort these edges from widest to narrowest and join them one by one with a disjoint set, keeping the number of farms in each part. When an edge of width `w` joins parts with `x` and `y` farms, exactly `x · y` pairs become connected, and all their other edges were at least as wide. So add `w · x · y`.

## Writing The Solution

Read the input, call `widthSums`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trailer-width-total-over-farm-run]]

The time complexity is O((n + Σk) log n) and the extra space is O(n log n).

Common mistake: multiplying each edge by farms below times farms above. That is the sum of route lengths, not of route minima.

**Minimum over pairs means: add edges from large to small and count what each one connects.**
