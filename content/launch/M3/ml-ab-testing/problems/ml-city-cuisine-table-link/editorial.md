## Problem

**Measure how far a table of counts is from "row and column have no link", and name the cell that is furthest.**

```text
Input      Output
2          20.000000000 2 0 0 3.872983346
2 3        6.666666667 2 0 0 -2.357022604
30 10 20
10 30 20
3 3
4 4 12
0 0 0
16 6 8
```

Every expected count is 20 and four cells are 10 away, so `S` is 4 times 100 / 20 = 20. Their `d` are plus or minus 3.87; the tie goes to row 0, column 0.

## Understand The Problem

- The totals alone give all expected counts.
- `df` counts how many cells you could fill freely once the totals are fixed.
- The sign of `d` says "more than expected" or "fewer".

> **Note:** One very large `S` can come from one cell, so always look at the cells before you tell a story about the whole table.

## Coming Up With The Solution

### Example 1: snacks at two hostels

The table is 8, 2 and 4, 6. Row totals are 10 and 10, column totals 12 and 8, so 6, 4, 6, 4 are expected. Each gap has size 2 and S = 4/6 + 4/4 + 4/6 + 4/4 = 3.3333. The first d is 2 / root(6 x 0.5 x 0.4) = 1.826.

**Why this example?** All four sizes of `d` are equal here, which shows why the tie rule matters in small tables.

### Brute force

Add up the row and the column again for every cell. A table of 250 by 400 then needs 65 million additions, far too slow in plain Python.

### Optimal

Take the totals once and drop the empty lines, which would only cause divisions by 0. The outer product of the two total arrays, over N, is the full table of expected counts. `S` and all `d` follow as whole-table steps. Take the first place within 1e-9 of the maximum and map it back through the lists of kept rows and columns.

## Writing The Solution

Read the input, call `link_in_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r c) and the extra space is O(r c).

Common mistake: Comparing the raw gaps, or the gaps over the root of expected. Cells of big rows and columns can move less, and only the two shares correct for it.

**One number says whether there is a link; the scaled gaps say where.**
