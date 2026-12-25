## Problem

**Count the neighbouring pairs that hold the same question paper set.**

```text
Input   Output
4       8
3 4 2   0
3 4 3   4
2 2 1   0
1 5 3
```

In the first hall the rows are 1212, 1212 and 1212, so each of the 4 columns has 2 matching pairs. In the second hall the rows are 1231, 2312, 3123 and nothing matches.

## Understand The Problem

- Handing out goes on from the end of one row to the start of the next.
- Only side by side and directly behind count, not diagonals.
- The hall can have 10^18 seats, so it cannot be built.

> **Note:** What decides a match is only the difference between two seat numbers.

## Coming Up With The Solution

### Example 1: one row length that fits

Take 2 rows, 6 seats and 3 sets. The rows are 123123 and 123123. Side neighbours are never equal. All 6 front and back pairs match, so the answer is 6.

**Why this example?** 6 is a multiple of 3, so the second row starts again at set 1.

### Brute force

Build the grid and compare every seat with its right and back neighbour. It needs r times c steps, up to 10^18.

### Optimal

Number the seats 0, 1, 2, ... in the order of handing out. Seat number x gets set x mod k, plus 1. Two seats match exactly when k divides the difference of their numbers. Side neighbours differ by 1, so they match only when k is 1, and there are r · (c - 1) such pairs. Front and back neighbours differ by c, so they match only when c is a multiple of k, and there are c · (r - 1) such pairs. Add the parts that apply, in 64-bit.

## Writing The Solution

Read the input, call `samePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-hall-paper-sets-neighbour-run]]

The time complexity is O(1) per hall and the extra space is O(1).

Common mistake: checking the number of rows instead of the seats in one row, or forgetting the case k = 1.

**For repeating labels, only the distance between two places matters.**
