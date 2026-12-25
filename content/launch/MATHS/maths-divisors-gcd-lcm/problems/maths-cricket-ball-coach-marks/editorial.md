## Problem

**Add, over all balls 1 to n, every divisor of the ball number that is at least m, modulo 1000000007.**

```text
Input   Output
6 1     33
```

For 6 balls and all coaches, the balls get 1, 3, 4, 7, 6 and 12. Together that is 33.

## Understand The Problem

- Coach `d` exists for every d from `m` to `n`.
- Coach `d` writes on `n // d` balls.
- The answer is only the remainder by 1000000007.

> **Note:** The sum is near n squared, far bigger than a 64-bit integer, so take remainders on the way.

## Coming Up With The Solution

### Example 1: a start in the middle of a block

Take n = 10 and m = 4. Coaches 4 and 5 mark 2 balls each, and coaches 6 to 10 mark 1 ball each. The first block adds (4 + 5) × 2 = 18. The second adds 6 + 7 + 8 + 9 + 10 = 40. The answer is 58.

**Why this example?** It shows that the first block starts at m, not at the place where that quotient first appears.

### Brute force

Visit each coach from m to n. With n = 10^10 that is ten billion steps, far too slow.

### Optimal

Change the question. Instead of asking which numbers land on each ball, ask how much each coach adds: coach d adds `d × (n // d)`. So the answer is this value summed over d. The quotient `q = n // d` stays the same for a run of neighbouring d, and the run ends at `n // q`, the biggest d that still fits q times in n. There are at most about 2√n different quotients, so about 200000 runs. Each run adds `q` times the sum of consecutive numbers, `(first + last) × count / 2`. In languages with fixed integers, halve the even factor first, then take remainders before multiplying.

## Writing The Solution

Read the input, call `markTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-cricket-ball-coach-marks-run]]

The time complexity is O(√n) and the extra space is O(1).

Common mistake: multiplying two big values before taking the remainder, which overflows 64 bits.

**When many terms share the same quotient, add them as one block.**
