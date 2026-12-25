## Problem

**For each pair of loom and colour, find the first agreement after which the group of the loom owns that colour.**

```text
Input       Output
5 4 5       3
1 2 1 3 2   0
1 2         -1
3 4         3
2 4         1
1 3
1 3
3 1
5 1
4 2
1 2
```

Looms 1, 2 and then 3, 4 form pairs, and agreement 3 joins the two pairs. So loom 1 sees colour 3 at 3, and loom 5 stays alone.

## Understand The Problem

- Agreement numbers count every agreement, even a useless one.
- `0` means the colour is in the loom's own pot.
- Questions do not change anything; each starts from the beginning.

> **Note:** All agreements are known before the questions are answered, so their order can be prepared once.

## Coming Up With The Solution

### Example 1: a line with seams

Agreements 2-3, then 1-2, then 3-4 build one line, for example 1, 2, 3, 4 with seams 2, 1, 3. Loom 2 and loom 4 have seams 1 and 3 between them, so they meet at agreement 3. Loom 2 and loom 3 meet at agreement 1.

**Why this example?** The largest seam between two looms is exactly the moment the two ends come into one piece.

### Brute force

Replay all agreements for every question. That is about 10^13 steps at the limits.

### Optimal

Keep each group as a linked list of looms. When agreement `t` joins two groups, hang one list after the other and write `t` on the seam. In the final line, two looms are in one group after `t` agreements exactly when every seam between them is at most `t`. So their meeting time is the largest seam between them, with a huge seam between different final groups. A longer stretch can only have a larger maximum, so for colour `c` only the nearest such loom on the left and on the right of `u` matter. Find them by binary search and read the maxima from a sparse table.

## Writing The Solution

Read the input, call `firstJoin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-join-bringing-wanted-dye-run]]

The time complexity is O((n + m) log n + q log n) and the extra space is O(n log n).

Common mistake: checking one side only, or choosing the side by distance in the line instead of by the maximum.

**Put merges on a line, and "when do they meet" becomes a range maximum.**
