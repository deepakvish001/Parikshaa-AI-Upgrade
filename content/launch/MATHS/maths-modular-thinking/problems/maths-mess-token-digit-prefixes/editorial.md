## Problem

**Count the prefixes of the token that are divisible by k, and print the remainder of the whole token.**

```text
Input   Output
7       2 3
14353
```

With k equal to 7 the remainders after each digit are 1, 0, 3, 0 and 3. Two of them are 0, and the last one is the counter.

## Understand The Problem

- A prefix is the first few digits of the token, read as one number.
- The token can have `10^5` digits, so it does not fit in any integer type.
- A lucky moment means remainder `0`.

> **Note:** The remainder of a number mod `k` is what is left after taking out all the multiples of `k`. Adding or removing a multiple of `k` never changes it.

## Coming Up With The Solution

### Example 1: a token with a zero in it

Take `k = 6` and token `204`. After 2 the remainder is 2. After 0 it is `20 % 6 = 2`. After 4 it is `24 % 6 = 0`. So one lucky moment and counter 0.

**Why this example?** The zero digit still multiplies by 10, so it changes what is carried.

### Brute force

Build every prefix as a big number and divide it. The prefixes have about `10^10` digits in all, which is too much work.

### Optimal

Suppose the prefix is `x = qk + r`. After the digit `d` the number is `10x + d = 10qk + 10r + d`. The part `10qk` is a multiple of `k`, so it does not matter. Hence the new remainder is `(10r + d) % k`. Start with `r = 0` and apply this once per digit, counting the zeros. The value `10r + d` can reach about `10^10`, so use a 64 bit type.

## Writing The Solution

Read the input, call `tokenCounter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-token-digit-prefixe-run]]

The time complexity is O(L) and the extra space is O(1).

Common mistake: keeping the remainder in a 32 bit integer, or using the digit sum rule for a `k` other than 3 or 9.

**To read a long number mod k, carry only the remainder.**
