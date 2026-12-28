## Problem

**Replace every missing reading by the average of the readings that are present.**

```text
Input               Output
2                   2
4                   2.000000 3.500000 5.000000 3.500000
2.00 nan 5.00 nan   2
2                   0.000000 0.000000
nan nan
```

In the first case 2 and 5 are present, so the average is 7 / 2 = 3.5 and both gaps get 3.5. In the second case nothing is present, so both places become 0.

## Understand The Problem

- `nan` marks a lost hour; `0` is an hour in which nothing was used.
- The answer has the same length and the same order.
- The number of gaps is counted in the input after your call, so work on a copy.

> **Note:** A filled value is a guess. It keeps the average of the column where it was, but it hides that something was lost. A later problem of this chapter keeps a mark beside the value for that reason.

## Coming Up With The Solution

### Example 1: a quiet afternoon

Readings 6, `nan`, 3, 9. Three are present and add up to 18, so the average is 18 / 3 = 6. The filled array is 6, 6, 3, 9.

**Why this example?** Dividing by all four places would give 18 / 4 = 4.5, so this small case shows at once which count is right.

### Brute force

Walk once to add and count the present readings, walk again to fill the gaps. That is already fast enough for 50,000 readings; NumPy only makes it shorter and quicker.

### Optimal

Ask `np.isnan` for a True/False array of the gaps. Its opposite picks the present readings, and their mean is the value to write. Copy the array and write that value where the mark is True. Before the mean, look whether every place is a gap: then write 0.

## Writing The Solution

Read the input, call `fill_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Taking the mean of the whole array. One `nan` makes the whole mean `nan`, and then no gap is filled at all.

**First decide which values you really know, then compute only from them.**
