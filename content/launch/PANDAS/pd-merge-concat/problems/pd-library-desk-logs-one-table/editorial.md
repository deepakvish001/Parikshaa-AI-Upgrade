## Problem

**How do you stack the logs of many desks into one table with clean entry numbers?**

```text
Input   Output
1       3
2 3     1 501 7
2       2 601 9
501 7   1 502 8
502 8
1
601 9
0 2 1
```

In sample 1 desk 1 has two rows and desk 2 has one, so the entries are numbered 0, 1 and 2.

## Understand The Problem

- Rows stay in desk order, and inside a desk in their own order.
- Each row must remember its desk.
- Entry numbers must not repeat.

> **Note:** without a new index, two desks both have a row labelled `0`.

## Coming Up With The Solution

### Example 1: two small desks

Take desk 1 with books 3 and 4, and desk 2 with book 5. Plain `concat` gives labels `0, 1, 0`, so asking for label 0 returns books 3 and 5 together. With `ignore_index=True` the labels are `0, 1, 2` and label 0 is book 3 only. The `desk` column says 1, 1, 2.

**Why this example?** it shows the repeated label that the question would hit.

### Brute force

Keep one Python list and append every desk's rows to it. The position in the list is the entry number. It is correct, but it throws away the table and its columns.

### Optimal

First add the column `desk` to each frame with `assign`, using `enumerate` over all desks starting at 1. Then `pd.concat` stacks them in list order, and `ignore_index=True` throws away the old labels and counts from zero. Last, choose the columns in the asked order.

## Writing The Solution

Read the input, call `day_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows) and the extra space is O(rows).

Common mistake: calling `concat` without `ignore_index`, which looks right when printed without the index but answers questions wrongly.

**After stacking tables, check the index before you trust a label.**
