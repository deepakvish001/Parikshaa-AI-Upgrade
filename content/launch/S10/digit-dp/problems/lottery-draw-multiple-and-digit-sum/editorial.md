## Problem

**Count the numbers from 1 to N that are divisible by k and have digit sum s.**

```text
Input    Output
99 3 9   10
```

With k = 3 and s = 9 every number with digit sum 9 is a multiple of 3, and there are ten of them up to 99.

## Understand The Problem

- Both rules must hold at the same time.
- `k` can be far larger than the number of digits allows as a state.
- The ticket has at most 13 digits, so a very large `s` can match nothing.

> **Note:** A digit DP needs positions × sums × remainders states. With k up to 10^9 that does not fit.

## Coming Up With The Solution

### Example 1: a split with blocks of 100

Take k = 7, s = 10 and tickets hi · 100 + lo. For hi = 1 the low part must have digit sum 9, and 100 + lo must be a multiple of 7, so lo mod 7 must be 5. The low part 54 fits: 154 is 7 · 22 and its digits add to 10.

**Why this example?** The high part fixes exactly one pair that the low part must have.

### Brute force

Test each ticket up to 10^12. Much too slow, and even the multiples of a small k are too many.

### Optimal

Choose B near the square root of N. A ticket is hi · B + lo with lo < B, and its digit sum is sum(hi) + sum(lo). It is divisible by k when lo mod k equals −hi · B mod k. So count all low parts once by the pair (digit sum, remainder). For every full high part, add the count of the one needed pair. The last high part has only the low parts up to N mod B, so test them directly. The work is about 2 · 10^6 steps.

## Writing The Solution

Read the input, call `countWinners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-draw-multiple-and-digi-run]]

The time complexity is O(√N) and the extra space is O(√N).

Common mistake: forgetting the partial last block, or forgetting to multiply hi by B in the remainder.

**When a remainder is too big to be a state, split the number and match the two halves.**
