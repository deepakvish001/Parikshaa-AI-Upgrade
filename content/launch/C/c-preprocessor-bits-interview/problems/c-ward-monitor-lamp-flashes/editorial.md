## Problem

**How many set bits, on working positions only, do all the numbers from `l` to `r` have together?**

```text
Input            Output
2                5
1 4 4294967295   2
1 4 1
```

The numbers 1 to 4 are `001`, `010`, `011` and `100`, which hold 1, 1, 2 and 1 ones. With all lamps working the answer is 5. With only lamp 0 the odd numbers count, so the answer is 2.

## Understand The Problem

- A broken lamp adds nothing, so only the bits of `working` are counted.
- Both ends of the range are included.

> **Note:** `r + 1` can be 4294967296, which does not fit in `uint32_t`.

## Coming Up With The Solution

### Example 1: counting one bit

Count bit 1 among the numbers below 11. The cycle has 4 numbers: two with bit 1 equal to 0, then two with it equal to 1. Eleven numbers make two full cycles, giving 4, and a rest of 3 numbers, of which one is past the first half. So 5 numbers below 11 have bit 1: 2, 3, 6, 7 and 10.

**Why this example?** it needs one division per bit instead of a walk over the numbers.

### Brute force

Loop over every number and clear its lowest set bit until it is zero. The counting of one number is quick, but the full 32-bit range has over four thousand million numbers.

### Optimal

Write a helper that counts flashes for all numbers below `x`. For every working bit `b` take the full cycles of length `2^(b+1)`, each with `2^b` ones, plus the part of the remainder that goes past `2^b`. The answer is the helper at `r + 1` minus the helper at `l`. All sums use `uint64_t`.

## Writing The Solution

Read the input, call `flashes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * 32) and the extra space is O(1).

Common mistake: keeping the total or `r + 1` in 32 bits, which silently wraps around for big shifts.

**When a range is too long to walk, count one bit at a time.**
