## Problem

**Count the zeros at the end of a product written in base `b`.**

```text
Input    Output
3 10     1
10 3 7
```

The base 10 is `2 × 5`. In 10, 3 and 7 the prime 2 appears once and the prime 5 once. So one `2 × 5` can be made, and there is one zero.

## Understand The Problem

- `a[i]` is the factor of stage `i`.
- `b` is the base of the counter.
- A zero at the end means one more factor `b` in the number.

> **Note:** The product has up to 900000 decimal digits, so no ordinary number type can hold it.

## Coming Up With The Solution

### Example 1: base 18, where one prime comes twice

Take `b = 18`, which is `2 × 3 × 3`, and stages 6, 4, 9. The prime 2 appears 1 + 2 + 0 = 3 times. The prime 3 appears 1 + 0 + 2 = 3 times. Prime 2 allows 3 zeros, and prime 3 allows `3 // 2 = 1`. The answer is 1.

**Why this example?** The two primes have the same total, yet 3 is the one that limits, because every `b` needs two of them.

### Brute force

Multiply all the numbers with big integers and divide by `b` while it divides. It is right, but the product becomes enormous.

### Optimal

A number ends in `z` zeros in base `b` exactly when `b` multiplied `z` times divides it. Write `b` as primes with powers. Then this means: for each prime `p` with power `e`, the number holds `p` at least `z * e` times. The count of `p` in a product is the sum of its counts in the factors. So prime `p` allows `total // e` zeros, and the answer is the smallest of these. Trial division up to the square root of `b` finds the primes, about 31623 steps, and `b` has at most 9 different ones.

## Writing The Solution

Read the input, call `endingZeros`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-folding-machine-trailing-run]]

The time complexity is O(√b + n · (k + log a)), k is the number of different primes of b and the extra space is O(n).

Common mistake: counting zeros in each factor alone. A 2 from one stage and a 5 from another also make a zero.

**Trailing zeros in base b are decided by the scarcest prime of b, measured against its power.**
