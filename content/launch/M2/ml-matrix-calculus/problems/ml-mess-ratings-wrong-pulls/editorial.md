## Problem

**Find every fault in a program for the slopes of a rating model that must learn from the rated cells only.**

```text
Input       Output
1           7.500000000
2 2 1 0.5   0.000000000
4 99        3.000000000
-1 1        -3.000000000
1 0         3.000000000
0 1
2
1
1
2
```

The misses are -2 and 1, both divided by the 2 rated cells. The number 99 plays no part, whatever it is.

## Understand The Problem

- `M` decides which cells count, not the value in `X`.
- The loss and its slopes must be divided by the same count.
- The penalty works on every number, rated or not.

> **Note:** The loss was right and the slopes were wrong. Such a program runs quietly, so always compare a few slopes with a small nudge.

## Coming Up With The Solution

### Example 1: why a new shape is not a transpose

The misses [[1, 2, 3], [4, 5, 6]] belong to 2 students and 3 dishes. Dish 1 should get 1 and 4. A reshape to 3 rows gives it 1 and 2, which are the misses of student 1 for two different dishes.

**Why this example?** With one dish both give the same column, which is why the first check looked fine.

### Brute force

Go over the rated cells in loops and add each share. It is right, and small enough to serve as a test for the repaired program.

### Optimal

There are four faults. The mask must blank the whole miss, not only the rating, or an unrated cell pulls its guess towards 0. The slopes must use the count of rated cells, as the loss does. The dishes need the transposed table of misses. And a count of 0 must become 1, so that the first part turns into 0.

## Writing The Solution

Read the input, call `loss_and_pulls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m k) and the extra space is O(n m).

Common mistake: Stopping after the first repair. One fault hides another, so use shapes that are not square, blank cells and an empty table together.

**A slope is right only when it belongs to exactly the loss you wrote.**
