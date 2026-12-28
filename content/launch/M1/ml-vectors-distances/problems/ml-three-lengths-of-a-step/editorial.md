## Problem

**Measure one step of the blade in three ways: all slides together, the straight distance, and the longest slide.**

```text
Input             Output
2                 7.000000 5.000000 4.000000
2                 11.000000 7.000000 6.000000
1.00 2.00
4.00 -2.00
3
0.00 0.00 0.00
2.00 -3.00 6.00
```

The step is 3 and -4, so the three lengths are 7, 5 and 4.

## Understand The Problem

- The step is the end minus the start, not the end alone.
- A slide of -4 is as long as a slide of 4.
- The order of the output is L1, L2, max.

> **Note:** The max norm is never above L2, and L2 is never above L1. It is a quick check of your answer.

## Coming Up With The Solution

### Example 1: a small move with three motors

From 1, 1, 1 to 2, -1, 3. The slides are 1, -2 and 2, with sizes 1, 2 and 2. Their sum is 5. The squares 1, 4 and 4 add up to 9, whose root is 3. The largest size is 2.

**Why this example?** One slide is negative, so a forgotten sign would give 1 in place of 5.

### Brute force

Go over the motors with a loop and carry three values: the sum, the sum of squares and the largest so far. It is right, and slow only because Python handles 40,000 numbers one at a time.

### Optimal

Subtract the arrays once and take the size of every entry. From that one array read the sum, the root of the summed squares and the maximum. Each is one pass, so the time grows with `d`.

## Writing The Solution

Read the input, call `three_lengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) and the extra space is O(d).

Common mistake: Looking for the maximum before the signs are gone. A slide of -18 then loses to a slide of 3.

**Find the step, drop the signs, then measure.**
