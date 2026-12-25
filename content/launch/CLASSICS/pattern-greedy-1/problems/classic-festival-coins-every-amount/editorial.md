## Problem

**Buy as few tokens as possible so that every amount from 1 to the target can be paid.**

```text
Input   Output
3 16    2
2 5 6
```

The amount 1 is missing, so buy 1. Token 2 then gives 1 to 3. The token 5 leaves a hole at 4, so buy 4, giving 1 to 7. Now 5 gives 12 and 6 gives 18.

## Understand The Problem

- The tokens are already sorted.
- Each token is used at most once in a single price, but every price starts fresh.
- The answer counts only the new tokens.

> **Note:** Buying a token is worth most when it is as large as possible without leaving a hole, which is exactly the first missing amount.

## Coming Up With The Solution

### Example 1: a big token that must wait

Take tokens 1, 3, 12 and target 25. Token 1 gives 1. Token 3 is above 2, so buy 2, giving 3. Token 3 gives 6. Token 12 is above 7, so buy 7, giving 13. Token 12 gives 25. Two tokens are bought.

**Why this example?** The large token is useless until the smaller amounts are covered, and then it helps a lot.

### Brute force

Try to buy 0 tokens, then 1, then 2, checking every choice of values. This only works for a tiny target such as 20.

### Optimal

Say every amount from 1 to `r` can be paid. A new token `v` also pays `v + 1` to `v + r`, so there is no hole when `v ≤ r + 1`, and the stretch becomes `r + v`. If the next token is bigger, the amount `r + 1` needs a new token, and the largest safe one is `r + 1`. Each purchase at least doubles `r`, so there are about 50 of them.

## Writing The Solution

Read the input, call `fewestCoins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-festival-coins-every-a-run]]

The time complexity is O(m + log amount) and the extra space is O(1).

Common mistake: keeping `r` in 32 bits, or stopping when the old tokens are finished.

**Grow one stretch with no holes, and buy the first missing value.**
