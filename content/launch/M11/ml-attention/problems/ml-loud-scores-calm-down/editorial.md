## Problem

**Measure how sharp each listener's weights are with plain scores and with scores divided by the root of `d`.**

```text
Input     Output
1         0.866813 0.636311 0.665241 1.200893
1 3 4
1 1 1 1
1 1 1 1
1 1 0 0
0 0 0 0
```

Halving the scores 4, 2, 0 to 2, 1, 0 takes the biggest weight from 0.87 to 0.67 and the entropy from about 0.64 bits to 1.20 bits.

## Understand The Problem

- A big top weight and a small entropy both mean a sharp row.
- The entropy is never more than the base 2 logarithm of `n`.
- For `d` = 1 the root is 1, so the two halves are the same.

> **Note:** If the numbers in a query and a key are random with spread 1, each product has spread 1 and a sum of `d` of them has spread root of `d`. Dividing by that root brings it back to 1. A very sharp softmax also has gradients near 0, so the model learns slowly.

## Coming Up With The Solution

### Example 1: size 16

With `d` = 16 the scores 8 and 0 become 2 and 0. The plain weights are 0.99966 and 0.00034: the entropy is about 0.004 bits. The calm weights are 0.881 and 0.119: the entropy is 0.527 bits.

**Why this example?** One division turns a nearly closed choice into an open one.

### Brute force

Go listener by listener with plain loops. With 200,000 pairs and long keys this takes many millions of steps in Python.

### Optimal

One matrix product gives all plain scores. A helper takes a table, removes each row's largest score, makes the weights and returns the largest weight and the entropy of every row. Call it twice. Where a weight is 0, use 1 inside the logarithm so the term is 0.

## Writing The Solution

Read the input, call `calm_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * n * d) and the extra space is O(m * n).

Common mistake: Dividing by the root of the number of speakers. It is the length of a key that makes the scores grow, not how many keys there are.

**Longer keys make louder scores; the root of `d` turns the volume back.**
