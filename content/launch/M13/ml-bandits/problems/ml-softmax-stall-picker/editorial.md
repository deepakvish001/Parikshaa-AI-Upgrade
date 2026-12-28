## Problem

**Turn scores into softmax shares at a given temperature, then use given numbers to pick stalls by those shares.**

```text
Input                                 Output
1                                     0.665241 0.244728 0.090031
3 4 2                                 0 1 2 0
5.00 3.00 1.00
0.100000 0.700000 0.950000 0.400000
```

The scores 5, 3, 1 divided by 2 lie 1 apart. The weights 1, 0.367879, 0.135335 add up to 1.503215, which gives the shares 0.665241, 0.244728, 0.090031. The picks follow from the running totals.

## Understand The Problem

- `tau` divides the scores: small means greedy, large means nearly equal shares.
- The shares keep the order of the stalls, even if a later stall is better.
- A visitor goes to the first stall whose running total is greater than `u`.

> **Note:** This way of choosing is a middle road. Unlike a coin that sometimes picks any stall at random, it tries the second best stall far more often than the worst one.

## Coming Up With The Solution

### Example 1: two stalls with huge scores

Scores 1001 and 1000, `tau` 1. `exp(1001)` is too big for a float. Take away 1001: the powers are 0 and -1, the weights 1 and 0.367879, the shares 0.731059 and 0.268941. With `u` 0.8 the first total 0.731059 is not enough, so stall 1 is picked.

**Why this example?** Only the difference of 1 matters, so the answer is the same as for scores 1 and 0.

### Brute force

Compare each stall with every other to get its share, and walk along all shares for each visitor. With 1,000 stalls and 20,000 visitors that is 20 million steps.

### Optimal

Subtract the largest score, divide by `tau`, take `exp` and divide by the sum. Multiplying all weights by one factor leaves the shares alone, which is why the slide is allowed. The running sum of the shares is sorted, so a binary search finds each `u` quickly.

## Writing The Solution

Read the input, call `send_visitors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + m log k) and the extra space is O(k + m).

Common mistake: Taking away the smallest score. The powers are then positive and still overflow when the scores lie far apart.

**In a softmax only differences count, so measure them from the top.**
