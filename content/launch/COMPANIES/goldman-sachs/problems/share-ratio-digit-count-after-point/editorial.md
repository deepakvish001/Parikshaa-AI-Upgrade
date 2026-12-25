## Problem

**Count how often the digit `d` appears in the first `k` digits of `p / q` after the point.**

```text
Input      Output
1 7 1 10   2
```

1/7 repeats the block 142857. In 10 places you get one whole block and then 1428, so the digit 1 appears twice.

## Understand The Problem

- Only the digits after the point count, so you can start with `p % q`.
- A division that ends still has digits: they are all zeros.
- `k` and the answer can reach 10^18, so use a 64-bit type.

> **Note:** The next digit and every later digit depend only on the current remainder.

## Coming Up With The Solution

### Example 1: digits before the cycle

Take 1/6. The remainder 1 gives digit 1 and becomes 4. The remainder 4 gives digit 6 and becomes 4 again. So the digit 1 comes once, and then 6 repeats for ever. For the digit 6 and `k = 9` the count is 8.

**Why this example?** The first digit is not part of the cycle, which is the case most people miss.

### Brute force

Divide `k` times and count. With `k` near 10^18 this would run for many years.

### Optimal

There are only `q` possible remainders, so within `q` steps one of them returns. Store the position where each remainder first appeared, and a running count of `d` for every position. When a remainder returns, the digits from its first position form the cycle. The answer is the count before the cycle, plus the number of full rounds times the count in one round, plus the count in the unfinished round. All three come from the running count.

## Writing The Solution

Read the input, call `countDigit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:share-ratio-digit-count-after-run]]

The time complexity is O(min(k, q)) and the extra space is O(q).

Common mistake: Treating the whole run as the cycle, or keeping the number of rounds in a 32-bit integer.

**A process with few states must repeat, and then huge `k` costs nothing.**
