## Problem

**Make a total or an average over chosen axes and send its slope back to every cell that went into it.**

```text
Input         Output
1             1 2
2 2 3         6.000000 18.000000
1 2 3 4 5 9   2 1 3
2             2.500000 3.500000 6.000000
sum 0 1       2 2 3
1 10          2.000000 3.000000 4.000000 11.000000 12.000000 13.000000
mean 1 0
2 4 6
```

The seed 10 of the second row total reaches the cells 4, 5, 9 in full; the seed 6 of the last column average is split in two parts of 3.

## Understand The Problem

- `axis` may hold several axes, in any order, and negative ones.
- The same slope comes back whether `keepdims` is true or false; only the shape of the result differs.
- Shares of several requests add up in one page.

> **Note:** This is the problem of undoing a broadcast seen in a mirror. Copying forward means adding back, and adding forward means copying back.

## Coming Up With The Solution

### Example 1: two shelves of pots

A shelf by pot page of weights is `[[2, 4], [1, 3]]`. The average for each shelf is 3 and 2, shape `(2,)`. The seed is `[10, 40]`. Seen as `(2, 1)` it becomes `[[10], [40]]`, half of it is `[[5], [20]]`, and the copy over the page is `[[5, 5], [20, 20]]`. Without the new axis NumPy would copy `[5, 20]` as a row and give `[[5, 20], [5, 20]]`, with no warning.

**Why this example?** The page is square, so the wrong way raises no error and shows only in the numbers.

### Brute force

Work out the group of each cell from its place, count the groups, and give out the seed. That is a Python loop over 60,000 cells and up to 4 axes for each of 5 requests.

### Optimal

Compute the sum with the axes kept; its shape is the one we need on the way back. The group size is the size of the page divided by the size of the result. In the push, reshape the slope to the kept shape, divide it by the group size for a mean, and add it to `x.slope`; NumPy copies it along the axes of size 1.

## Writing The Solution

Read the input, call `squeeze`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * N) and the extra space is O(N).

Common mistake: Dividing a mean's slope by the size of the whole page. For the average of each row the group is one row.

**A total passes its slope on whole, an average passes it on in equal parts.**
