## Problem

**How do you combine morning stock, delivery and sales into one table in a fixed order?**

```text
Input     Output
1         2
2 2 2     atta 10 5 3 12
atta 10   dal 4 1 5 0
dal 4
atta 5
dal 1
atta 3
dal 5
```

Both items appear in all three tables, so atta ends with 12 and dal with 0.

## Understand The Problem

- The index of the result is the item name, and its order is fixed by the statement.
- A missing entry means 0, and every column stays a whole number.

> **Note:** an item with 0 left is not removed.

## Coming Up With The Solution

### Example 1: one new item

Stock is `pen 3`, delivery is `cap 2, pen 1`, sold is `cap 1`. The order is pen, then the new item cap. Reindexing gives before 3, 0; in 1, 2; sold 0, 1. So after is 4 and 1.

**Why this example?** it has a new item, and a table that misses an item.

### Brute force

Write down the items in order, then for each one search all three tables. It is correct but repeats the search for every item.

### Optimal

Make every table a `Series` indexed by item. Decide the index before combining: the stock index, with the delivery names that are not in it appended. `reindex` with `fill_value=0` then gives three columns of equal length with no gaps, so they stay integers. The last column is plain column arithmetic.

## Writing The Solution

Read the input, call `day_end`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a + b + c) and the extra space is O(a + b).

Common mistake: joining first and calling `fillna(0)` later, which leaves floats like `5.0`.

**Fix the index first, then bring every column to it.**
