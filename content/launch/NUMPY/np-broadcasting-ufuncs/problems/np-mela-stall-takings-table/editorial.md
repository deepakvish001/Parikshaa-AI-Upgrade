## Problem

**How do you use one price per column and one rent per row in a single expression?**

```text
Input   Output
1       23 73
2 2     43 13
3 4
5 1
10 20
7 7
```

In sample 1 the prices are 10 and 20, so the sales are 30, 80 in row 0 and 50, 20 in row 1. Taking the rent 7 off every cell gives 23, 73 and 43, 13.

## Understand The Problem

- `price` has one number for each column, so its place is the last axis.
- `rent` has one number for each row, so it needs shape `(m, 1)`.

> **Note:** NumPy compares shapes from the right. A missing axis on the left counts as size 1.

## Coming Up With The Solution

### Example 1: two stalls and three items

Take `qty` of shape `(2, 3)`. `price` of shape `(3,)` is read as `(1, 3)`, and is used again for every row. `rent` of shape `(2,)` would be read as `(1, 2)`, and 2 does not match 3. With `rent[:, np.newaxis]` the shape is `(2, 1)`, and its one column is used again for all three columns.

**Why this example?** the same two numbers either fail or work, only because of the axis they sit on.

### Brute force

Two Python loops over every cell do the job. With `200` cases of `40 × 40` cells that is 320000 slow steps, and the code is longer than the idea.

### Optimal

Write `qty.astype(np.int64) * price` and then subtract `rent[:, np.newaxis]`. Broadcasting repeats the small arrays without copying them by hand. The change to `int64` comes before the multiplication, because a product that already wrapped in `int32` cannot be repaired later.

## Writing The Solution

Read the input, call `takings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * m * n) and the extra space is O(m * n).

Common mistake: subtracting `rent` directly. On a square table it runs without any error and takes the rent off the wrong direction.

**Compare shapes from the right, and add an axis where one number belongs to one row.**
