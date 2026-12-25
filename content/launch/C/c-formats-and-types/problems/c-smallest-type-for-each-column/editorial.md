## Problem

**Which is the first type in the list that holds every number of a column?**

```text
Input       Output
2           u8 3
3 1 200 7   i8 2
2 -1 100    5
```

The column 1, 200, 7 lies between 0 and 255, so `u8` takes it with 3 bytes. The column -1, 100 has a negative number, so `u8` is out and `i8` takes it with 2 bytes. Together that is 5 bytes.

## Understand The Problem

- One column has one type for all its numbers.
- The order of the list decides between two types of the same size.
- The bytes are the count of numbers times the size of the type.

> **Note:** fixed-width types have the same size and limits on every machine, which plain `int` and `long` do not promise.

## Coming Up With The Solution

### Example 1: a mixed column

Take the column 40000, -2. The smallest is -2 and the largest 40000. The `u` types cannot hold -2. `i8` stops at 127 and `i16` at 32767. `i32` holds both, so the column needs 2 times 4, that is 8 bytes.

**Why this example?** a negative number and a large one together skip several types.

### Brute force

For every type, walk through the whole column and check each number. That is up to seven walks. It is fast enough here, but the same facts about the column are found again and again.

### Optimal

A type holds the column exactly when it holds the smallest and the largest number. Find both in one walk, keeping them in `int64_t`. Then walk through the table and stop at the first type with `low <= small` and `big <= high`. The number of rows in the table is `sizeof types / sizeof types[0]`, and the last row holds everything.

## Writing The Solution

Read the input, call `pick_type`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total k) and the extra space is O(total k).

Common mistake: looking only at the largest number, using `<` where a value may sit exactly on the limit, or storing the extremes in `int`, which cuts large values.

**A range question needs only the two ends; keep them in a type wide enough for the input.**
