## Problem

**For every day, count the jumps that light at least the needed number of marks.**

```text
Input   Output
12 3    12 8 6
1 4 5
```

With 12 marks, the divisors are 1, 2, 3, 4, 6 and 12. They get 1, 1, 2, 2, 2 and 4 jumps. Adding from the top: need 4 takes 4, 6 and 12, which is 8 jumps, and need 5 takes 6 and 12, which is 6 jumps.

## Understand The Problem

- `n` is the number of marks, and each jump `k` is between 1 and `n`.
- A mark counts once, however often the hand lands on it.
- Every day is answered on its own.

> **Note:** n can be 10^12, so you cannot try the jumps one by one. You can only look at the structure of n.

## Coming Up With The Solution

### Example 1: a clock with 10 marks

For 10 marks, jump 5 lights 2 marks and jump 10 lights 1. Jumps 2, 4, 6 and 8 light 5 marks. Jumps 1, 3, 7 and 9 light all 10. So a day that needs 6 marks gets 4, and a day that needs 5 gets 8.

**Why this example?** All four kinds of jumps appear, so you can see that the gcd with 10 alone decides the answer.

### Brute force

Try each jump, compute the lit marks as n / gcd(n, k), and count for each day. This is about n times q steps, hopeless at 10^12.

### Optimal

With jump `k` the hand lights `n / gcd(n, k)` marks. For a divisor `d` of `n`, the jumps that light `d` marks are `(n / d) · j` with `j` between 1 and `d` and `gcd(j, d) = 1`. So there are `phi(d)` of them. Factor `n` up to its square root, build every divisor together with its phi, sort them, add the phi values from the largest down, and binary search each need.

## Writing The Solution

Read the input, call `countJumps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clock-hand-jumps-enough-marks-run]]

The time complexity is O(√n + D log D + q log D), D is the number of divisors of n and the extra space is O(D + q).

Common mistake: looping over all divisors for every day. There can be 6720 of them and 50000 days.

**When a question asks about gcd(n, k) for all k, group the k by divisor and count each group with phi.**
