## Problem

**Measure how well the scores put frauds above honest transfers, by pairs and by the best line.**

```text
Input                                              Output
1                                                  0.750000 0.500000
7
0.6000 0.8000 0.3000 0.5000 0.1000 0.2000 0.0500
0 1 0 1 0 1 0
```

The frauds win 4, 3 and 2 pairs, 9 of 12, so the AUC is 0.75.

## Understand The Problem

- An AUC of 0.5 is what random scores give, 1 is a perfect order, and below 0.5 the order is upside down.
- The gap keeps its sign: catching fewer frauds than honest transfers is not a success.

> **Note:** Plot the caught share against the false share as the line comes down and you get the ROC curve. The AUC is the area under it, and a tie makes a slanted step.

## Coming Up With The Solution

### Example 1: a tie of two

Frauds at 0.7 and 0.4, honest at 0.7 and 0.1. The first fraud earns 0.5 + 1, the second 0 + 1: 2.5 of 4 pairs, 0.625. Line 0.7 has gap 0.5 − 0.5 = 0, line 0.4 has 1 − 0.5 = 0.5. The best gap is 0.5.

**Why this example?** A program that splits the tie would see 0.5 or 0.75 for the area.

### Brute force

Compare every fraud with every honest transfer. With 30,000 of each that is 900 million pairs, far too many.

### Optimal

Transfers with one score are all alike, so group by distinct score and count both kinds in each group. A running sum of the honest counts tells how many lie below a group. Each fraud there earns that many points plus half of the honest ones in its own group. Double everything and the sum stays a whole number until one last division. Running sums from the top give both shares for every real line.

## Writing The Solution

Read the input, call `rank_quality`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Sorting the rows and reading the shares after each one. Inside a tie that shows a line nobody can draw.

**Equal scores move together, in the area and in the gap.**
