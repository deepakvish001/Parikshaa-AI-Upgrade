## Problem

**Run a feed-forward layer with one of three smooth bends, after finding the middle size and cutting one flat array into matrices.**

```text
Input                  Output
2                      3
2 1 swiglu 3 9         1.327646
1                      -0.807971
-2                     4
1 0 -1 2 1 1 1 3 0.5   1.869290
1 1 gelu_tanh 1 8
1
1 -1 0.5 0 2 1 1 3
```

In case 1 the middle size is 3, so nine weights are three matrices of three. The word 1 gives 0.731059 · 2 · 1 + 0 - 0.268941 · 1 · 0.5 = 1.327646.

## Understand The Problem

- `size` does not have to be used: `h` follows from `d` and `multiple`.
- `multiple` changes nothing for the two GELU kinds.
- The exact and the tanh form differ by up to about 0.0005, far above the tolerance.

> **Note:** 8d/3 is two thirds of 4d. Three matrices of that width cost the same number of weights as two matrices of width 4d.

## Coming Up With The Solution

### Example 1: middle size for a word of 4 numbers

d = 4: 8 · 4 = 32, and 32 / 3 goes down to 10. With multiple 4 the next one up is 12; with multiple 5 it stays at 10. GELU would use 16.

**Why this example?** One case moves up and one stays, the two branches where rounding goes wrong.

### Brute force

Work out every middle number with its own loops. For 600 words and a middle of 256 that is tens of millions of steps in Python.

### Optimal

Find `h` with whole division, cut the flat array at `d · h` and `2 · d · h`, and use matrix products for the whole table. The gate as z / (1 + exp(-z)) is safe: for very negative z the power becomes infinity and the gate 0.

## Writing The Solution

Read the input, call `soft_layer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d h) and the extra space is O(n h + size).

Common mistake: Writing the gate as exp(z) / (1 + exp(z)). At z = 1000 both are infinite and the result is not a number.

**A soft bend lets small negative numbers leak through, so their weights can still learn.**
