## Problem

**Find the quotient of two signed integers, cut toward zero, without multiplying or dividing.**

```text
Input   Output
2       15
75 5    -7
-29 4
```

75 holds 5 fifteen times. -29 holds 4 seven whole times, and the signs differ, so the answer is -7.

## Understand The Problem

- Each pair is separate, and `b` is never 0.
- Cutting toward zero means dropping the fraction, for negative answers too.
- Only `-2147483648 / -1` leaves the 32 bit range.

> **Note:** The size of `-2147483648` does not fit in a signed 32 bit integer, so take sizes in a 64 bit type.

## Coming Up With The Solution

### Example 1: 47 divided by 6

6 shifted by 3 is 48, too big. Shifted by 2 it is 24, which fits, so 23 is left and the answer gets 4. Shifted by 1 it is 12, which fits, so 11 is left and the answer gets 2. Shifted by 0 it is 6, which fits, so 5 is left and the answer gets 1. The quotient is 7.

**Why this example?** One shift is too big and three fit, so both branches are seen.

### Brute force

Subtract the divisor until less than it is left, and count. With `b = 1` and a large `a` this is about two billion steps for a single pair.

### Optimal

The quotient is a sum of powers of two. Test them from the largest down. Compare `left >> s` with the divisor instead of `divisor << s` with `left`, so nothing overflows. When it fits, subtract and switch the bit on. That is 32 tries for every pair. Decide the sign from the two input signs, and finally limit the result to `2147483647`.

## Writing The Solution

Read the input, call `fullShares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-divide-without-divide-run]]

The time complexity is O(32) per pair and the extra space is O(1).

Common mistake: taking the absolute value in 32 bits, so that the smallest integer stays negative.

**Long division in binary is just shift, compare and subtract.**
