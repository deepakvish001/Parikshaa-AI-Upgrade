## Problem

**Repair a program that turns shop facts into steps, so that new shops are measured the same way as old ones.**

```text
Input   Output
1       -1.000000 -1.000000
4 1 2   1.000000 1.000000
10 2    -1.000000 -1.000000
20 6    1.000000 1.000000
10 2    1.000000 -1.000000
20 6
20 2
```

The old areas have mean 15 and spread 5. The new area 20 is one spread above, so it is 1. Two helpers are one spread below the mean 4, so it is -1.

## Understand The Problem

- The old table comes out with mean 0 and spread 1 in each column.
- The new table usually does not, and that is right: new shops may really be bigger.
- A column that never changed in the old table is only shifted, not stretched.

> **Note:** The same bug hides well in real work. With many new rows that look like the old ones, the two rulers are nearly equal and nobody notices.

## Coming Up With The Solution

### Example 1: one column, one new shop

Old values 4, 8 and 12 have mean 8. The squares of the distances are 16, 0 and 16, their mean is 10.667 and the spread is 3.266. A new shop with 12 gets 4 / 3.266 = 1.225, the same as the old shop with 12. The broken program gives 0.

**Why this example?** One new shop makes the fault as big as it can be.

### Brute force

Loops over columns and rows, with the mean and the spread taken from the old values, give the right answer in one pass for each step. For 60,000 numbers that is fine, only long to write.

### Optimal

The broken loop asks each table for its own mean and spread. So the new shops were compared with each other and not with the shops the model knows. Take both numbers from the old table, along the rows, one a column. Replace a spread of 0 by 1. Then subtract and divide both tables with the same two rows of numbers.

## Writing The Solution

Read the input, call `scale_both`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((a + b) · d) and the extra space is O((a + b) · d).

Common mistake: Joining both tables before taking the mean. Twins then agree, but the old table loses its mean of 0, and the model has peeped at rows it should not know.

**Learn the ruler on old rows, then only read it for new ones.**
