## Problem

**For each word and context, say how much more often they meet than luck would give, and 0 if it is not more.**

```text
Input   Output
1       0.415037 0.000000 0.000000
2 3 1   0.000000 1.000000 1.000000
4 0 0
2 1 1
```

Word 0 has all 4 of its meetings with context 0, but this context is common, so the value is only 0.415037.

## Understand The Problem

- Rows are words, columns are contexts; only the columns get the power.
- The new context shares are divided by their own sum, so they add to 1.
- A value of 1 means twice as often as luck, 2 means four times.

> **Note:** Rare contexts get very high values from one or two meetings. The power lifts their share a little, and so their values come down.

## Coming Up With The Solution

### Example 1: two words, two contexts, power 0.5

The rows are (4, 4) and (12, 0), so N = 20. The columns add to 16 and 4, their roots are 4 and 2, and the shares are 0.6667 and 0.3333. Row 0 has share 0.4. Its cells have ratios 0.2 / 0.26667 = 0.75 and 0.2 / 0.13333 = 1.5, so the values are 0 and 0.584963. Row 1 has the ratio 0.6 / 0.4 = 1.5, so 0.584963, and 0.

**Why this example?** Row 0 has equal counts, and still only the rare context is above luck.

### Brute force

Add up the row and the column again for each cell. A table of 1000 by 60 needs 60,000 cells times 1060 steps, about 64 million.

### Optimal

Take the row sums, the column sums and the total once. Raise the column sums to the power and divide by their sum. A column of word shares times a row of context shares gives the luck table. Then take the logarithm only in cells with a count, and cut at 0.

## Writing The Solution

Read the input, call `company_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W K) and the extra space is O(W K).

Common mistake: Taking the logarithm first and cleaning up later. An empty row gives 0 / 0, which is not-a-number, and the largest of it and 0 is still not-a-number.

**Compare the count with luck, not with zero.**
