## Problem

**After pumps are fitted, changed and removed, count the pumps that water junction `u`.**

```text
Input   Output
5 5     1
1 2     2
2 3
3 4
4 5
1 1 2
1 5 1
3 3
1 5 2
3 3
```

Both pumps are 2 pipes from junction 3. At first only the one with reach 2 gets there. After the other reach grows to 2, both do.

## Understand The Problem

- A pump at `w` with reach `r` waters `u` when the distance is at most `r`.
- Each junction holds at most one pump.
- Reach 0 waters only its own junction.

> **Note:** Every pump has its own reach, so one search from the queried junction cannot use a single radius.

## Coming Up With The Solution

### Example 1: leftover reach at a middle junction

Junction `c` is 2 pipes from pump A with reach 5 and 3 pipes from pump B with reach 3, in different branches. Leftovers at `c` are 3 and 0. A query 1 pipe from `c`, in a third branch, asks how many leftovers are at least 1: only A.

**Why this example?** It turns two distances into one number per pump.

### Brute force

For every query walk the whole tree and test each pump met. That is over a billion steps.

### Optimal

In the centroid tree every junction has at most 15 centroids above it. For a pump at `w` and a centroid `c` above it, `u` in another branch is reached when `d(u, c) ≤ r - d(c, w)`. So `c` keeps a Fenwick tree counting leftovers, indexed by distance: drop negative leftovers, and cut large ones to the size of the part, since no junction there is farther. Keep a second tree per branch for the same pumps. A query adds, for every `c` above `u`, the count of leftovers at least `d(u, c)` and subtracts the count from `u`'s branch. A change of reach removes the old leftovers and adds the new ones.

## Writing The Solution

Read the input, call `reaching_pumps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pumps-that-reach-my-orchard-run]]

The time complexity is O((n + q) log² n) and the extra space is O(n log n).

Common mistake: adding a new reach without removing the old one, or forgetting to subtract the branch.

**When each source has its own radius, store what is left of it at the centroid.**
