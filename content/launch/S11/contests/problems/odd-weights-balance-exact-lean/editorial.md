## Problem

**Put the weights 1, 3, ..., 2n−1 on two pans so that left minus right is exactly d.**

```text
Input   Output
2       RLRL
4 4     -1
3 -5
```

In the first case the left pan needs (16 + 4) / 2 = 10 grams, and 7 + 3 gives that. In the second it needs (9 − 5) / 2 = 2 grams, which no set of odd weights gives.

## Understand The Problem

- All weights are used, so the two pans together hold `n²` grams.
- Any valid choice is accepted.
- The numbers can reach 10^10, beyond 32 bits.

> **Note:** The question is only about which weights go left. The rest go right on their own.

## Coming Up With The Solution

### Example 1: five weights

Take weights 1, 3, 5, 7, 9 and d = 7. The left pan needs (25 + 7) / 2 = 16. Take 9, 7 is left. Take 7, nothing is left. So the left pan holds 9 and 7.

**Why this example?** It shows the greedy choice, and how the leftover shrinks to zero.

### Brute force

Try every set of weights for the left pan. With 100000 weights this is hopeless.

### Optimal

The left pan must weigh `S = (n² + d) / 2`, a whole number from 0 to `n²`. A single 2 cannot be made, since 1 can be used only once, and `n² − 2` would mean the right pan weighs 2. Every other total works. Go from the largest weight down and take a weight if it fits, unless it would leave exactly 2. In that case smaller weights still cover the need.

## Writing The Solution

Read the input, call `splitWeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:odd-weights-balance-exact-lean-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: a plain greedy that takes everything that fits and ends up needing 2.

**Before building, find the totals that can never be built.**
