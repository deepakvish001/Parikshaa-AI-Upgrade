## Problem

**Move every reading outside the range from `lo` to `hi` to the nearest edge, and count both kinds of move.**

```text
Input                       Output
2                           2 1
5 2.00 8.00                 2.00 4.00 8.00 8.00 2.00
1.50 4.00 9.20 8.00 -3.00   1 1
3 2.50 6.50                 2.50 4.00 6.50
1 4 7
```

1.5 and -3 are below 2, so two readings are raised. 9.2 is above 8, so one is lowered. The reading 8 is on the edge and stays.

## Understand The Problem

- `lo` and `hi` belong to the range.
- The array keeps its length and order; no reading is thrown away.
- Whole readings can still get a bound with decimals.

> **Note:** The two counts matter as much as the array. Two changed readings a day are sensor noise; two hundred mean that the range is wrong or that the fridge is really warm.

## Coming Up With The Solution

### Example 1: a hot afternoon

Readings 3, 7, 12, 1 with the range from 2.5 to 7. Only 1 is below 2.5, so one is raised. Only 12 is above 7, so one is lowered. The new array is 3, 7, 7, 2.5.

**Why this example?** It has a reading on the edge, and whole readings with a bound that has a decimal, the two places where code goes wrong.

### Brute force

Visit each reading and ask two questions. This is one pass over 50,000 readings, so it is fine; the array form says the same in fewer lines.

### Optimal

Compare the array with `lo` and with `hi` before anything changes; the sums of the two True/False arrays are the counts. Then make a float version and limit it: take the larger of reading and `lo`, then the smaller of that and `hi`.

## Writing The Solution

Read the input, call `keep_inside`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Copying a whole-number array and writing 2.5 into it. NumPy keeps the type of the array and silently stores 2.

**Count on the old array, repair on a new float array.**
