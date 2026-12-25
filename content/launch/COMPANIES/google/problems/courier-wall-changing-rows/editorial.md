## Problem

**Trace test parcels through a range of rows while rows are being replaced.**

```text
Input     Output
3 3 4     2 2
RDL       0 2
DXD       0 3
LDD
2 1 3 1
1 2 DDD
2 1 3 1
2 2 3 3
```

The first parcel goes from column 1 to column 2 and finds an `X` in row 2. After row 2 becomes `DDD`, the same parcel passes all three rows.

## Understand The Problem

- A report is a row and a column; row 0 means the parcel was not stuck.
- A jammed parcel never moves again.
- The wall is narrow: at most 8 columns.

> **Note:** The width is tiny and the height is large. A table with one entry per column is cheap to copy and join.

## Coming Up With The Solution

### Example 1: two blocks of rows in a wall of 3 columns

The upper block sends columns 1, 2, 3 to 2, 2, and jams column 3 in row 2. The lower block sends 1, 2, 3 to 1, 3, 3. Joined: column 1 goes 2 then 3. Column 2 goes 2 then 3. Column 3 stays jammed in row 2.

**Why this example?** It shows that a jammed entry must skip the lower block completely.

### Brute force

Walk each parcel down row by row. With 30000 rows and 30000 events that is about 9 * 10^8 steps.

### Optimal

A block of rows is a function: entry column to exit column, or to a jam. Functions join, and the order is upper first, lower second. A segment tree over the rows stores this table in each node. A change rebuilds one path in O(w log h). A test only needs one column, so it follows that column through O(log h) covering nodes, from top to bottom.

## Writing The Solution

Read the input, call `trackParcels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-wall-changing-rows-run]]

The time complexity is O((h + q · w) · log h) and the extra space is O(h · w).

Common mistake: applying the covering nodes out of order, or moving a parcel that is already jammed.

**When updates meet a long chain of small state changes, put the state functions in a segment tree.**
