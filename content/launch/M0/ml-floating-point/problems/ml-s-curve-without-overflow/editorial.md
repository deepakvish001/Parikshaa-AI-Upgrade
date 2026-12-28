## Problem

**Turn every score into a chance with the S-curve, without any overflow on the way.**

```text
Input                            Output
2                                0.500000 0.880797 0.000000 1.000000
4 float                          0.731059 0.268941 0.047426
0.000 2.000 -1000.000 1000.000
3 int
1 -1 -3
```

For -1000 the answer is 0.000000, although the formula as written would first need the gigantic exp(1000).

## Understand The Problem

- The answer is always from 0 to 1; only a step in the middle is huge.
- The scores may be whole numbers, but the chances are decimals.
- A very small exp that becomes 0 is harmless, because it is added to 1.

> **Note:** This curve ends many models that answer yes or no. While they train, scores can grow large, and one `inf` or `nan` then spreads through the whole model.

## Coming Up With The Solution

### Example 1: a score of -3

exp(3) is about 20.0855, so the formula as written gives 1 / 21.0855 = 0.0474. The other form uses exp(-3) = 0.0498: 0.0498 / 1.0498 = 0.0474. The same answer, and the second one never meets a large number.

**Why this example?** At -3 both forms work, so you can see that they agree.

### Brute force

Decimal numbers with a huge range can use the formula as it stands. They work one score at a time and are many times slower than a float array.

### Optimal

Multiply the top and the bottom of the fraction by exp(x): now it is exp(x) / (1 + exp(x)). The first form is safe from 0 up, the second below 0. Both need only t = exp(-|x|), which is between 0 and 1. Compute t for the whole array, then choose 1 / (1 + t) or t / (1 + t) by the sign.

## Writing The Solution

Read the input, call `chance_of_passing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing both exp(-x) and exp(x) inside `np.where`. It computes both sides for every score before it chooses, so the overflow still happens.

**Never give exp a large positive number if the same value can be written with a negative one.**
