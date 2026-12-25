## Problem

**For every value r, count the pairs of operators whose keys multiply to r modulo P.**

```text
Input     Output
7 4       3 0 1 0 0 0 2
0 2 3 3
```

With P = 7 and keys 0, 2, 3, 3: the zero makes 3 pairs, signal 6 comes from 2 pairs and signal 2 from 1 pair.

## Understand The Problem

- `a[i]` is the key of one operator, and equal keys belong to different operators.
- The output has one count for every value from 0 to P−1.
- Only the counts are reduced modulo 998244353.

> **Note:** A convolution adds indices, but here the keys are multiplied.

## Coming Up With The Solution

### Example 1: the powers of 2 modulo 5

Modulo 5 the powers of 2 are 1, 2, 4, 3. So keys 2 and 3 have exponents 1 and 3. Their sum 4 folds to 0 modulo 4, and 2^0 = 1. Indeed 2 · 3 = 6 = 1 mod 5.

**Why this example?** It shows the whole change of view, including the folding of the exponent.

### Brute force

Try every pair. With `n = 120000` that is about 7 billion pairs. Grouping equal keys still leaves about a billion pairs of values.

### Optimal

A prime has a primitive root g: its powers g^0, ..., g^(P−2) are all the non-zero values. Put the number of operators with key g^e at index e. Multiplying this array with itself counts ordered choices by the sum of exponents. Exponents work modulo P−1, so add the upper half onto the lower half. An operator chosen twice must be removed: count, for each signal, the keys v with v² equal to it. What is left counts every pair twice, so multiply by the inverse of 2. Signal 0 is found directly: z zero keys give z(z−1)/2 + z(n−z) pairs.

## Writing The Solution

Read the input, call `signalCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-operator-keys-signal-censu-run]]

The time complexity is O(P log P + n) and the extra space is O(P).

Common mistake: halving with integer division. The count may have passed the modulus, so only the modular inverse of 2 is right.

**When values multiply modulo a prime, their logarithms add, and addition is what a convolution does.**
