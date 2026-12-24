## Problem

**Find the cable whose loss separates the most ward and lab pairs.**

```text
Input   Output
5 5     4
WW.LL
1 2
2 3
3 1
3 4
4 5
```

Rooms 1, 2 and 3 form a ring, so those cables are safe. Cable 3-4 separates two wards from two labs.

## Understand The Problem

- A pair is one ward and one lab, in either order of sides.
- A cut only matters when there is no other way around.
- Parallel cables protect each other.

> **Note:** Such a cable is called a bridge. All of them can be found in one search.

## Coming Up With The Solution

### Example 1: a ring with a tail

Rooms 1, 2, 3 form a ring, and 3-4-5 is a tail. Kinds are L, ., W, W, L. In total there are 2 wards and 2 labs. Cable 4-5 cuts off one lab: 2 wards above times 1 lab gives 2. Cable 3-4 cuts off rooms 4 and 5 with 1 ward and 1 lab: 1·1 + 1·1 = 2. The answer is 2.

**Why this example?** Both directions of pairs appear in the second cut.

### Brute force

Remove each cable and search the network again. With 50000 cables this is billions of steps.

### Optimal

Run a depth first search from room 1 and give rooms numbers in the order first seen. For each room keep low, the smallest number reachable from its part using one extra cable. When child x of p finishes, the cable is a bridge if low[x] > number of p. Its part holds w wards and l labs, so it separates w·(L-l) + (W-w)·l pairs. Then add the counts to p. Do not reuse the cable you came by, tracked by its own id.

## Writing The Solution

Read the input, call `worstCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hospital-cable-cut-cut-off-pai-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent room instead of the cable, which breaks double cables.

**One DFS with low values answers every single-cable question.**
