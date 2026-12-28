## Problem

**Find which width rule and depth rule give a printed table of net sizes, then compute rows that are missing.**

```text
Input                    Output
1                        1 0
1 16 32 10 8             24 24 40 4
3 2 2 16 2               14050 1149328
2
65 110 32 5562 485616
110 100 32 4314 409920
1
130 160 32
```

The first printed row leaves only the width rules 1 and 2 with depth rule 0; the second row, where 17.6 became 16, leaves only rule 1. The asked net then has channels 24, 24, 40 and 4 blocks.

## Understand The Problem

- Factors are hundredths, so `110` means exactly 1.10.
- Every channel number is scaled, also those of the stem and the head.
- The expanded width inside a block is $e$ times the rounded input width; it is not rounded again.

> **Note:** Published nets round widths to multiples of 8 because hardware likes them. The guard keeps rounding from taking away more than a tenth of a layer.

## Coming Up With The Solution

### Example 1: one width, four rules

Width 12 with factor 0.90 is exactly 10.8, divisor 8. Nearest gives 8. Guarded sees 8 < 9.72 and gives 16. Up gives 16, down gives 8. At factor 1.20 the width is 14.4 and three rules agree on 16; only down says 8.

**Why this example?** No single width tells all four rules apart, so several rows are needed.

### Brute force

List every single convolution of a net, add its weights and work, and repeat for the 12 pairs of rules and all rows.

### Optimal

Write z as a whole number of hundredths and round by whole-number division. A stage costs its first block plus the same amount for each later block. Test each pair of rules on all rows and both columns; the one that survives gives the asked nets.

## Writing The Solution

Read the input, call `rebuild_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(12 * m * n) and the extra space is O(n).

Common mistake: Rounding up `1.1 * 10` in floats: it is 11.000000000000002, so the depth becomes 12. The other trap is stopping at the first pair that fits one row.

**Get the counting exact first; then the table itself tells you the missing rule.**
