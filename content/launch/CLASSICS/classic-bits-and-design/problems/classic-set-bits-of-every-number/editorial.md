## Problem

**For each number from 0 to n, report how many 1 bits it has.**

```text
Input   Output
5       0 1 1 2 1 2
```

The numbers 0 to 5 are 0, 1, 10, 11, 100 and 101 in binary. Counting the ones gives 0, 1, 1, 2, 1, 2.

## Understand The Problem

- The input is one number `n`, and the answer has `n + 1` values.
- The value at position `i` is the number of 1 bits of `i`.
- When `n` is 0 the answer is the single value 0.

> **Note:** The point of the question is to reuse work. Counting every number from scratch is correct but does the same thing again and again.

## Coming Up With The Solution

### Example 1: the number 13

13 is 1101. Drop the last bit and you get 110, which is 6 and has two ones. The dropped bit is 1. So 13 has 2 + 1 = 3 ones. In the same way 12, which is 1100, takes the two ones of 6 and adds 0.

**Why this example?** 13 and 12 share the same half, so one stored answer serves two numbers.

### Brute force

Turn each number into binary and count the ones. That costs about 17 steps per number here, so it passes, but it is `O(n log n)` and ignores all earlier answers.

### Optimal

Shifting `i` right by one bit removes exactly the last bit and leaves a smaller number. So the count of `i` is the count of `i >> 1` plus `i & 1`. Fill the array from 1 to `n`. Each entry needs one lookup and one addition, so the total is `O(n)`. Another way uses `i & (i - 1)`, which removes the lowest 1 bit: then the count is that value's count plus 1.

## Writing The Solution

Read the input, call `litLamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-set-bits-of-every-numb-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: believing that every even number has one 1 bit, which holds only for powers of two.

**Find a smaller number that differs in one bit, and reuse its answer.**
