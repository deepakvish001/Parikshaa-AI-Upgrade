## Problem

**Turn the misses of a model into squared or plain costs, weigh the rows, and return them all, their sum or their weighted mean.**

```text
Input           Output
2               4.750000
3 square mean   1.000000 6.000000 0.000000
4 10 6
5 7 6
1 2 1
3 plain none
4 10 6
5 7 6
1 2 1
```

The misses 1, -3 and 0 have squares 1, 9 and 0. With weights 1, 2 and 1 they cost 19 in all, and the weights add up to 4, so the mean is 4.75.

## Understand The Problem

- `guess` is a column of shape `(n, 1)`, the other two arrays are flat.
- The weight multiplies the finished cost, not the miss.
- `none` keeps one number for each row.

> **Note:** The square punishes one big miss much harder than many small ones. The plain miss grows evenly, so one odd pot cannot take over the bill.

## Coming Up With The Solution

### Example 1: two pots, one important

Targets 10 and 20, guesses 12 and 25, weights 3 and 1. The misses are 2 and 5. Square costs are 12 and 25, the sum is 37 and the mean 37 / 4 = 9.25. Plain costs are 6 and 5, the sum is 11 and the mean 2.75.

**Why this example?** The far pot costs more in the square bill and less in the plain bill, though its weight is the same in both.

### Brute force

Go over the rows with a loop, adding each weighted cost and each weight. It is right and takes `n` steps, but every step runs in slow Python.

### Optimal

Flatten the guesses first, so that the miss is one number a row. Then square it or drop its sign, and multiply by the weights. These weighted costs are the answer for `none`. For `sum` add them, and for `mean` divide by the total weight, or return 0 when that total is 0.

## Writing The Solution

Read the input, call `miss_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Subtracting `(n,)` from `(n, 1)`. NumPy raises no error: it makes an `n` by `n` table where every guess meets every target, and the mean of it looks like a normal loss.

**Match the shapes, find the costs row by row, and put them together at the very end.**
