## Problem

**Score how well two groupings of the same shoppers match, in three ways.**

```text
Input      Output
2          0.500000000 0.750000000 0.343711018
4          1.000000000 1.000000000 1.000000000
7 7 3 3
1 1 1 2
3
5 5 5
-2 -2 -2
```

In case 1 the table has rows (2, 0) and (1, 1). One pair is together in both and two are apart in both: 3 of 6. The row maxima 2 and 1 give purity 3/4.

## Understand The Problem

- Labels are names. Renaming the groups must not change any score.
- Purity is not symmetric: swap the two inputs and it can change.
- The log base does not matter for NMI, because it cancels in the division.

> **Note:** Purity can be cheated. Put every shopper in a group of one and it becomes 1. The Rand index and NMI both notice this.

## Coming Up With The Solution

### Example 1: five shoppers

Made (0, 0, 0, 1, 1), true (0, 0, 1, 1, 1). The rows of the table are (2, 1) and (0, 2). Cells hold 1 + 1 = 2 pairs, rows 3 + 1 = 4, columns 1 + 3 = 4. Agreeing pairs: 10 + 4 - 4 - 4 = 6, so the Rand index is 0.6. Purity is 4/5.

**Why this example?** Both groupings have the same sizes here, yet they disagree on four pairs.

### Brute force

Check all pairs, and scan the lists for each group. With 60,000 shoppers that is 1.8 billion pairs, far too many.

### Optimal

Turn labels into 0, 1, 2, ..., give each shopper the code `row * columns + column` and count the codes: the table. All pairs, minus the row pairs, minus the column pairs, plus twice the cell pairs are the agreeing ones. Row maxima give purity. For NMI use only the cells above 0, so no log of 0 appears.

## Writing The Solution

Read the input, call `compare_groups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + r * c) and the extra space is O(n + r * c).

Common mistake: Calling the pairs that are together in both the whole agreement. Pairs kept apart by both count too, and usually there are more of them.

**Fill one table, and every score is a short sum over it.**
