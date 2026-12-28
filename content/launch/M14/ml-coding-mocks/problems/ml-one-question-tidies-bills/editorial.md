## Problem

**Find the one column and threshold that make the spread of the bills inside the two groups fall the most.**

```text
Input        Output
2            0 2.500000 9.000000
4 2 1        0 2.500000 2.250000
1.00 30.00
2.00 10.00
3.00 40.00
4.00 20.00
2 2 8 8
4 1 2
1.00
2.00
3.00
4.00
0 6 6 6
```

Column 0 at 2.5 puts the bills 2, 2 on one side and 8, 8 on the other. Both groups have spread 0, so the fall is the whole spread, 9.

## Understand The Problem

- A home whose value is equal to the threshold goes left.
- The spreads are weighted by the size of their group.
- `leaf` is asked of both sides.

> **Note:** This is one step of growing a tree. A full tree asks the same thing again inside each group.

## Coming Up With The Solution

### Example 1: four homes, one column

Values 1, 2, 3, 4 with bills 0, 0, 0, 8. The mean is 2 and the spread 12. Bills minus mean: -2, -2, -2, 6. Running sums: -2, -4, -6. Falls: 4 times (1 + 1/3) over 4 = 1.33, then 16 times 1 over 4 = 4, then 36 times (1/3 + 1) over 4 = 12. The cut at 3.5 wins.

**Why this example?** The last cut takes the whole spread away, and the number 12 agrees with the spread we began with.

### Brute force

For every cut build both groups again. With 10,000 homes and 10 columns that is about a billion steps.

### Optimal

Sort each column. After the mean is taken away, the right sum is minus the left sum, so one running sum S gives every fall: S squared times (1/left + 1/right) over n. Rule out the cuts that are not allowed, then take the first best one by column and threshold.

## Writing The Solution

Read the input, call `best_question`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d log n) and the extra space is O(n d).

Common mistake: Cutting between two equal values. The numbers look good, but no threshold can make those two groups.

**Sort once, and one running sum judges every question.**
