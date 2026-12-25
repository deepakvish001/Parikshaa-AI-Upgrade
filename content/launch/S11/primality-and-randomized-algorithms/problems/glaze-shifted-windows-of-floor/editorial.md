## Problem

**Count the windows of the row that hold the pattern's multiset after one common shift.**

```text
Input           Output
3 7             2
3 5 3
5 7 5 1 3 1 2
```

5 7 5 holds two 5s and one 7, which is 3 3 5 moved by 2. 1 3 1 is the same moved by -2. Every other window has a sum that differs from 11 by a non-multiple of 3, or the wrong counts.

## Understand The Problem

- Order inside a window is free; counts are not.
- One `d` for the whole window, but windows choose separately.
- `d` may be negative.

> **Note:** There are up to 60000 windows and each may be 30000 long, so a window must be checked in constant time.

## Coming Up With The Solution

### Example 1: one hidden shift

Pattern 2 2 9 has sum 13. The window 6 13 6 has sum 25, so d = 4. Adding 4 to the pattern gives 6 6 13, which is the window. In the hash, B^6 + B^13 + B^6 equals B^4 times (B^2 + B^2 + B^9).

**Why this example?** The window is in another order and still matches, and d comes from the sums alone.

### Brute force

Sort each window and compare it with the sorted pattern. That is about 30000 windows times 30000 tiles.

### Optimal

The sum of a matching window is the pattern's sum plus m times d, so only one d can work, and it must be a whole number. To compare multisets use a fingerprint: the sum of B^c over the glazes, modulo a large prime, with random B. Adding d to every glaze multiplies the fingerprint by B^d. So compare the window's fingerprint with B^d times the pattern's. For negative d move B^(-d) to the other side, so no inverses are needed. The sum and the fingerprint slide in constant time. Two primes make a false match very unlikely.

## Writing The Solution

Read the input, call `countShifted`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glaze-shifted-windows-of-floor-run]]

The time complexity is O(n + m + C), C is the largest glaze number and the extra space is O(C).

Common mistake: giving every glaze an unrelated random weight. Then a shifted window has a fingerprint you cannot predict.

**Choose a hash that commutes with the change you want to ignore.**
