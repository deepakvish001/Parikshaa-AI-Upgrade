## Problem

**Find the median of all cells when each row is sorted but columns are not.**

```text
Input     Output
3 3       11
2 11 30
5 11 14
1 20 38
```

All nine points in order are 1 2 5 11 11 14 20 30 38, so the fifth, the middle one, is 11.

## Understand The Problem

- Only the rows are sorted; nothing links one row to another.
- `r × c` is odd, so there is exactly one middle place.
- Repeated values each count.

> **Note:** The median is the smallest value v such that at least half of the cells, rounded up, are not larger than v.

## Coming Up With The Solution

### Example 1: three short rows

Take rows 1 3 8, 2 4 6 and 5 7 9, so the half rounded up is 5. Try 5: the counts per row are 2, 2 and 1, total 5, so 5 is enough. Try 4: the counts are 2, 2 and 0, total 4, not enough. So the median is 5.

**Why this example?** The value 5 sits in the third row, away from the middle of the other rows.

### Brute force

Copy all values into one list, sort it and pick the middle. This works, but it spends O(rc log rc) time and rc extra space, and ignores the sorted rows.

### Optimal

Search over values, not positions. The lowest possible answer is the smallest first element, the highest is the largest last element. For a trial value, binary search each row for the number of elements not larger than it, and add them up. If the total is below the half, raise the low end; otherwise lower the high end. The loop ends on a value where the count first reaches the half, and such a value must be present in the grid.

## Writing The Solution

Read the input, call `middleScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-middle-score-of-row-so-run]]

The time complexity is O(r log c log V), V is the range of the points and the extra space is O(1) extra.

Common mistake: taking the median of the row medians, or using a lower bound, which leaves out values equal to the trial.

**When rows are sorted, counting is cheap, so search the answer by value.**
