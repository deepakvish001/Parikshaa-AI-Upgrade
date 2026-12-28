## Problem

**Find the true average of two papers whose marks are kept in `uint8` boxes.**

```text
Input       Output
2           140.0 75.5 50.0
3           200.0 128.0
180 71 60
100 80 40
2
200 128
200 128
```

The first child has 180 and 100. The total 280 is above 255, so it must be added in a bigger box; half of 280 is 140.

## Understand The Problem

- The dtype belongs to the whole array: every number sits in the same kind of box.
- Adding two `uint8` arrays gives a `uint8` array again.
- Averages can end in .5, so the result needs a dtype with decimals.

> **Note:** Photos are kept as `uint8` too. Adding or subtracting photos without casting is one of the most common silent mistakes in work with pictures.

## Coming Up With The Solution

### Example 1: two bags of sweets

The bags hold 170 and 90 sweets. In `uint8` boxes the total is 260 - 256 = 4, and half of it is 2. After casting, 170.0 + 90 = 260.0, and half of it is 130.

**Why this example?** An average of 2 for bags of 170 and 90 is plainly wrong, so you see the mistake at once.

### Brute force

Take the numbers out one by one and add them as Python numbers, which have no upper limit. It is right, but a Python loop is slow on large arrays.

### Optimal

Cast one array to `float64`. NumPy then adds in the bigger dtype of the two, so the second array needs no cast of its own. Now divide by 2: the halves stay too.

## Writing The Solution

Read the input, call `average_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing the cast around the finished sum. The total has already wrapped, and a bigger box only keeps the wrong number.

**Choose the bigger box before you add, not after.**
