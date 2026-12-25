## Problem

**Find the one machine whose removal divides the lcm of all intervals by the largest number.**

```text
Input      Output
4          4 11
8 6 3 11
```

The lcm of 8, 6, 3 and 11 is 264. Only the 8 holds 2 cubed, and only the 11 holds the prime 11, so they are the only machines that matter.

## Understand The Problem

- `L` is the lcm of all intervals and can have thousands of digits.
- We never need `L` itself, only the factor by which it shrinks.
- That factor divides `a[i]`, so it is small.

> **Note:** The lcm takes, for every prime, the highest exponent among all numbers. The primes do not affect each other.

## Coming Up With The Solution

### Example 1: a shared prime

Take 12, 4 and 5. For prime 2 the highest exponent 2 is held by two machines, so neither gains. For prime 3 only 12 has it, so it gains 3. For prime 5 only the third machine gains 5. The answer is machine 3 with 5.

**Why this example?** It shows that a large power is worth nothing when someone else has it too.

### Brute force

Compute the lcm without each machine. That is `n` lcms of `n` huge numbers, far too slow.

### Optimal

Make a table of the smallest prime factor up to the largest value, so each number splits in a few steps. For every prime keep the highest and second highest exponent, counting equal values as two. In a second pass, a number whose exponent equals the highest contributes `p` to the difference of the two; if the top is shared, the difference is zero and nothing happens. Take the first machine with the largest product.

## Writing The Solution

Read the input, call `bestSwitch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:switch-off-one-ward-beeper-run]]

The time complexity is O(A log log A + n log A), A is the largest value and the extra space is O(A + n).

Common mistake: counting the whole power `p^e`, or treating a shared top power as removable.

**For lcm questions think in exponents, and keep the best two of each prime.**
