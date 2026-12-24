## Problem

**Find the total installs of a campaign modulo m, for up to 10^18 days.**

```text
Input         Output
2             573
3 2 13 1000   4
5 3 4 7
```

The daily installs are 3, 6, 12 and so on for 13 days. The total is 24573, and its remainder by 1000 is 573.

## Understand The Problem

- The answer is `a · (1 + r + ... + r^(n-1))` modulo `m`.
- `m` need not be prime, so there may be no way to divide by `r - 1`.
- Values below 10^9 multiply to less than 10^18, which fits in 64 bits.

> **Note:** Fast powering finds `r^n` quickly. The sum can be built in the same walk.

## Coming Up With The Solution

### Example 1: six terms

For r = 2 and 6 terms: S(1) = 1, S(2) = 1 · (1 + 2) = 3, S(3) = 3 · 2 + 1 = 7, and S(6) = 7 · (1 + 8) = 63. That is 2^6 - 1, as it should be.

**Why this example?** The bits of 6 are 110, so both kinds of step appear.

### Brute force

Add day by day. For 10^18 days this would run for many years.

### Optimal

Keep two numbers for the first k terms: the sum `S` and the power `r^k`. Doubling k gives `S · (1 + P)` and `P · P`. Adding one more term gives `S · r + 1` and `P · r`. Read the bits of `n` from the highest: always double, and add one term when the bit is 1. That is about 60 steps.

## Writing The Solution

Read the input, call `counterShows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:referral-installs-total-wrappe-run]]

The time complexity is O(q log n) and the extra space is O(1).

Common mistake: using the division formula after taking a remainder. The division is then not exact.

**When you cannot divide, double the sum instead.**
