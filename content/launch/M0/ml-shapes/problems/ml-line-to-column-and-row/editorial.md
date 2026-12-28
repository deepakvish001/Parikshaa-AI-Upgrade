## Problem

**Place one line of marks as a column and as a row, without changing any mark.**

```text
Input      Output
2          (3,1) 64 71 58
3          (1,3) 64 71 58
64 71 58   (2,1) 90 35
2          (1,2) 90 35
90 35
```

The three marks become 3 rows of 1 mark, shape `(3,1)`, and then 1 row of 3 marks, shape `(1,3)`.

## Understand The Problem

- `(n,)` has one axis, so it is neither a row nor a column.
- In `(n, 1)` the first number counts rows and the second counts columns.
- The numbers inside stay the same: `n x 1` and `1 x n` are both `n`.

> **Note:** Many ready tools want a table with one row for each child, even when there is only one mark for each. That is why the column is needed so often.

## Coming Up With The Solution

### Example 1: water bottles in a queue

Bottles hold `[2, 5]` litres, shape `(2,)`. A new axis after the old one gives `[[2], [5]]`, shape `(2, 1)`. A new axis before it gives `[[2, 5]]`, shape `(1, 2)`.

**Why this example?** With two numbers you can see each bracket: the column has a small bracket around every number, the row has one big bracket around all.

### Brute force

Build new lists, one small list for each mark. It is right, but it copies all 20,000 marks one by one in Python.

### Optimal

The numbers already lie in the right order in memory. Only the shape has to change, so add an axis with 1 place: after the old axis for the column, before it for the row. NumPy copies nothing.

## Writing The Solution

Read the input, call `column_and_row`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Using `.T` to stand the line up. `.T` turns the axes round, and with only one axis there is nothing to turn: `(n,)` stays `(n,)`.

**One number in the shape means a line; a table always needs two.**
