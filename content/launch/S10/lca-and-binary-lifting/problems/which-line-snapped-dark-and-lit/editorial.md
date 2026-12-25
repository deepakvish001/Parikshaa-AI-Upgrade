## Problem

**For each report, count the single lines whose snapping explains all the dark and all the lit poles.**

```text
Input       Output
6 2         1
1 2 3 3 2   3
2 1 4 5 6
1 0 4
```

In the first report poles 4 and 5 meet at pole 3. The lit pole 6 meets pole 3 at pole 2, so only the line between 2 and 3 is left.

## Understand The Problem

- Line `i` darkens exactly the subtree of pole `i`.
- A dark pole allows the lines on its way to the substation.
- A lit pole forbids the lines on its way to the substation.

> **Note:** Depth is the number of lines from pole 1.

## Coming Up With The Solution

### Example 1: a chain with a side branch

Take the chain 1, 2, 3, 4 and a branch 5 from pole 2. Say pole 4 is dark and pole 5 is lit. Lines 4, 3 and 2 darken pole 4. Pole 5 shares only line 2 with pole 4, so line 2 goes out. Two lines stay: 3 and 4.

**Why this example?** The lit pole removes a piece at the top of the path and nothing else.

### Brute force

Try each line and walk up from every reported pole. With 40000 lines and 20000 reports this is far beyond the time limit.

### Optimal

A line darkens every dark pole only if it lies above all of them, so it lies on the path from L, their common ancestor, to the substation. A lit pole x forbids the lines shared by the paths of x and L, which run from the common ancestor of L and x up to the substation. So only the deepest of these points matters. Count depth[L] minus its depth. Jump tables give each common ancestor in O(log n).

## Writing The Solution

Read the input, call `suspectLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-line-snapped-dark-and-li-run]]

The time complexity is O((n + K) log n), K is the total number of reported poles and the extra space is O(n log n).

Common mistake: comparing lit poles with one dark pole instead of with the common ancestor of all of them.

**Turn each condition into a piece of one path, then cut the pieces.**
