## Problem

**Turn a prior and many small chances for each class into shares that add to 1, and give the log of the total weight.**

```text
Input           Output
2               0.25000000 0.75000000 -3.91202301
2 3             0.00000000 1.00000000 -6.90775528
0.5000 0.5000
0.2 0.5 0.1
0.4 0.5 0.15
2 2
0.9000 0.1000
0 0.9
0.1 0.1
```

The weights are 0.5 · 0.01 = 0.005 and 0.5 · 0.03 = 0.015. Their total is 0.02, so the shares are 0.25 and 0.75.

## Understand The Problem

- The shares depend only on how the weights compare, not on how small they are.
- A chance of 0 is allowed and rules its class out completely.
- When no class is possible, the priors are returned and the log is `-inf`.

> **Note:** A float stops near 10 to the power -323. Twenty words with chance 10 to the power -20 already pass it.

## Coming Up With The Solution

### Example 1: logs of three classes

The log weights are -1000, -1001 and `-inf`. Subtract the largest: 0, -1 and `-inf`. Taking exp gives 1, 0.368 and 0, total 1.368. The shares are 0.731, 0.269 and 0. The log of the total is -1000 + 0.313 = -999.687.

**Why this example?** It has numbers that `exp` cannot hold and one impossible class together.

### Brute force

Multiply with a decimal type that has 60 digits and a very wide range. It is exact enough, but every product runs in slow Python code, one chance at a time.

### Optimal

Add the logs of a row to get the log weight of its class; a chance of 0 gives `-inf`, which is the right log. Subtract the largest log weight, so the best class becomes exactly 1 after `exp`. A class that still becomes 0 is so far behind that its share is 0 anyway. Divide by the sum, and add the largest value back to the log of that sum.

## Writing The Solution

Read the input, call `class_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(KF) and the extra space is O(KF).

Common mistake: Taking logs and then calling `exp` on the raw sums. The numbers are as small as before, so the shares become 0 divided by 0.

**Stay in logs, and before you leave them move the largest one to 0.**
