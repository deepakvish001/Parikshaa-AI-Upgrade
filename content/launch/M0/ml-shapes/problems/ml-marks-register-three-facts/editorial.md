## Problem

**For each array, say how many axes it has, how long each axis is, and how many numbers it holds.**

```text
Input                          Output
3                              2 (2,3) 6
[[72, 65, 90], [58, 81, 77]]   1 (4,) 4
[40, 55, 61, 98]               0 () 1
35
```

The first array has rows and columns, so 2 axes. There are 2 rows with 3 marks each: shape `(2,3)` and size 6.

## Understand The Problem

- The number of opening brackets before the first number is `ndim`.
- The outermost brackets give the first number of the shape.
- `(4,)` is a shape with one axis. The comma only tells Python that it is a tuple.

> **Note:** Almost every mistake in machine learning code shows up first as a wrong shape. Reading the three facts is the quickest check there is.

## Coming Up With The Solution

### Example 1: two exam halls

`[[[3, 8]], [[6, 1]]]` starts with three brackets, so ndim is 3. The outer list has 2 items, each of them has 1 row, and each row has 2 marks. The shape is `(2,1,2)` and the size is 2 x 1 x 2 = 4.

**Why this example?** An axis with only 1 place is easy to miss, but it still counts as an axis.

### Brute force

Open the lists level by level, note their lengths, then count every number. For 20,000 numbers that is 20,000 steps.

### Optimal

A NumPy array carries its shape with it. `ndim` is the length of the shape and `size` is the product of its numbers, so all three are read at once, however large the array is. For a scalar the shape is empty and the product of nothing is 1.

## Writing The Solution

Read the input, call `three_facts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Using `len(a)` as the size. For a table it gives the number of rows only, and for a scalar it stops with an error.

**Before you compute with an array, look at its shape.**
