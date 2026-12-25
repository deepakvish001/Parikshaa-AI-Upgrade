## Problem

**Count, in a range, the numbers that have an odd number of odd divisors.**

```text
Input   Output
2       3
3 10    2
10 20
```

From 3 to 10 the lockers 4, 8 and 9 are open. 4 and 9 are squares, and 8 is twice the square 4.

## Understand The Problem

- A locker is changed once by each odd number that divides it.
- It ends open when it was changed an odd number of times.
- The ranges reach `10^18`, so no locker can be visited one by one.

> **Note:** The well known locker puzzle lets every number act. Here even monitors do not exist, so the set of open lockers is different.

## Coming Up With The Solution

### Example 1: locker 18 and locker 12

The odd divisors of 18 are 1, 3 and 9: three changes, so it is open. The odd divisors of 12 are 1 and 3: two changes, so it is closed. 18 is `2 × 9`, and 9 is a square. 12 is `4 × 3`, and 3 is not.

**Why this example?** Both numbers are even, but only the odd part decides the result.

### Brute force

Count the odd divisors of every locker in the range. With ranges of `10^18` lockers this never ends.

### Optimal

Write `n = 2^a · m` with `m` odd. The odd divisors of `n` are the divisors of `m`. Divisors come in pairs except when `m` is a square. So `m` must be a square. Then `n` is a square (`a` even) or twice a square (`a` odd). Up to `x` there are `isqrt(x)` squares and `isqrt(x // 2)` doubles, and no number is both. Subtract the count up to `L - 1` from the count up to `R`.

## Writing The Solution

Read the input, call `openLockers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lockers-after-odd-monitors-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: using a floating point square root. Near `10^18` it can round up and count one locker too many.

**Divisor parity is about squares; first find which divisors really count.**
