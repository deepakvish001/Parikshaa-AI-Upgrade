## Problem

**Keep all editions of a growing and shrinking register and report k-th smallest numbers in line ranges.**

```text
Input       Output
9           5
1 0 5       9
1 1 3       3
1 2 8       9
2 3 2
1 4 9
3 3 1 3 2
3 5 1 2 2
3 3 2 3 1
3 5 2 2 1
```

Edition 5 was made from edition 4, which had lost two lines, so it reads 5 9.

## Understand The Problem

- Editions are numbered only for orders of kind 1 and 2.
- `v` may be any old edition, so editions branch.
- `k` counts equal numbers separately.

> **Note:** A single array of lines cannot work, because a write on an old edition must not overwrite a newer branch.

## Coming Up With The Solution

### Example 1: cut and regrow

Write 6, then 2, giving edition 2 as 6 2. Strike one line to get edition 3 as 6, and write 9 to get 6 9. Edition 2 still reads 6 2, so its 2nd smallest is 6, while for edition 4 it is 9.

**Why this example?** Two branches share the first line and differ after it.

### Brute force

Walk the parent links for every question and sort the slice. A register of 15000 lines with 15000 questions means over 200 million steps before sorting.

### Optimal

Make one tree node per written line, its parent being the previous line. An edition is just a node, and striking s lines moves to the ancestor s steps up. Each node keeps a persistent count tree of the numbers on its path, made from its parent's tree with one new path. Lines i..j are the tree of the ancestor at depth j minus that of the ancestor at depth i-1. Binary lifting finds them, and the usual descent on the difference gives the k-th number.

## Writing The Solution

Read the input, call `registerKth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:struck-register-branches-kth-v-run]]

The time complexity is O(q log V) and the extra space is O(q log V).

Common mistake: using the newest node instead of the node of edition v.

**Append and cut-the-end histories are trees, and prefix versions live on their nodes.**
