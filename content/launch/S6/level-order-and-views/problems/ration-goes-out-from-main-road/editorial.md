## Problem

**List the houses column by column, from the main road outwards, west first.**

```text
Input       Output
5           1 5 2 3 4
1 2 3 4 5
```

House 1 and house 5 are on the main road. House 2 is one step west, house 3 one step east and house 4 two steps west.

## Understand The Problem

- Left moves one step west, right one step east.
- A column is read from north to south.
- Columns are read by distance, west before east.

> **Note:** The order of columns is the only unusual part. Inside a column it is the order of a row by row walk.

## Coming Up With The Solution

### Example 1: a short west arm and a long east arm

Take `3 1 4 -1 2 -1 5`. House 3 is at 0, house 1 at -1, house 4 at 1. House 2 is right of 1, so at 0. House 5 is right of 4, at 2. The order is 3 2, then 1, then 4, then 5.

**Why this example?** It has no column at -2, so the missing column must be passed over.

### Brute force

Give every house a key made of distance, side, row and its place in the row, then sort all of them. It is right and simple.

### Optimal

Walk row by row from the first house, carrying the column number. Append each house to the list of its column, which keeps north to south and left to right order. Then visit columns 0, -1, 1, -2, 2 and so on. Sorting the column numbers by distance and then value gives this order.

## Writing The Solution

Read the input, call `rationOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ration-goes-out-from-main-road-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: printing from the far west to the far east, which is the usual vertical order but not the one asked.

**First group, then decide the order of the groups.**
