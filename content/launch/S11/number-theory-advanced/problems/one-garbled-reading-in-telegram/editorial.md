## Problem

**Among d + 3 values of a degree-d polynomial, find the one that was changed, if any.**

```text
Input         Output
2             4 16
1 4 9 20 25
```

With `d = 2` take third differences. They are 4 and -12, not zero, so something is wrong. Their ratio points to hour 4, and the error there is 4, so the true value is 16.

## Understand The Problem

- A polynomial of degree at most `d` has all differences of order `d + 1` equal to 0.
- `d + 3` readings give exactly two such differences.
- All work is modulo the prime 998244353.

> **Note:** The difference of order `k = d + 1` starting at hour 1 is the sum of `(-1)^(k - t) · C(k, t) · y[t + 1]` for `t` from 0 to `k`.

## Coming Up With The Solution

### Example 1: a line with a bad last reading

Take `d = 1` and readings 3, 5, 7, 12. The second differences are `3 - 10 + 7 = 0` and `5 - 14 + 12 = 3`. The first window misses the error, the second sees it. So hour 4 is bad, and the true value is 12 - 3 = 9.

**Why this example?** The bad reading is at the end, where one of the two numbers is silent.

### Brute force

Guess the bad hour, rebuild the polynomial and test it. That is cubic, far too slow for 80000.

### Optimal

Put `k = d + 1`. A single error `e` at hour `j` changes the first difference by `±C(k, j - 1)·e` and the second by `∓C(k, j - 2)·e`. Dividing, the binomials cancel to `second / first = -(j - 1) / (k + 2 - j)`. So `j = (second·(d + 3) - first) / (second - first)`. This also gives hour 1 and hour `d + 3`. Then `e` is `first` divided by its coefficient, or `second` itself when `j = d + 3`. Both zero means no change.

## Writing The Solution

Read the input, call `findGarbled`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-garbled-reading-in-telegra-run]]

The time complexity is O(d) and the extra space is O(d).

Common mistake: trusting the first `d + 1` readings. The bad one can be among them.

**Zeros that should appear and do not can tell you both where the error is and how big it is.**
