## Problem

**Count the nights in a range on which a chosen lamp glows.**

```text
Input        Output
1            4
2 4 12 0 8
```

With a = 2 and m = 12 the lamps go 1, 2, 4, 8 and then 4, 8 again and again, so lamp 4 glows on nights 2, 4, 6 and 8.

## Understand The Problem

- Night `n` lights lamp `a^n mod m`.
- `a` and `m` may share primes, so the first nights need not come back.
- The range can reach 10^18, so only the repeating structure can count it.

> **Note:** A solution that only finds the first matching night is not enough here.

## Coming Up With The Solution

### Example 1: a short head and a period of two

Take a = 3, b = 9, m = 18 and nights 0 to 7. The lamps are 1, 3, 9, 9, 9 and so on. After night 2 the lamp stays 9, so lamp 9 glows on nights 2 to 7, which is 6 nights.

**Why this example?** The head has two different lamps that never come back, and the cycle has length one.

### Brute force

Walk every night from 0 to R and compare. R is up to 10^18, so it can never finish.

### Optimal

Split m as m1 times m2, where m1 holds the primes that also divide a. A prime power in m1 is at most 2^29, so for every n of at least 32, a^n is 0 modulo m1. Count nights below 32 one by one. For later nights, lamp b needs b to be 0 modulo m1, and a^n to equal b modulo m2. There a is invertible, so the powers are purely periodic with period T, the order of a, and the matching n are one residue class x0 modulo T. Baby step giant step with about sqrt(m) steps finds both x0 and T. Then count the class inside the range by division.

## Writing The Solution

Read the input, call `countNights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-pandal-lamp-day-count-run]]

The time complexity is O(sqrt(m)) a case and the extra space is O(sqrt(m)).

Common mistake: assuming the sequence repeats from night 0.

**Cut off the short head first; what remains is a clean cycle with an invertible base.**
