## Problem

**Count the ways to change exactly one digit of the code so that it becomes a multiple of 11.**

```text
Input   Output
1090    1
```

For 1090 the alternating sum from the right is `0 - 9 + 0 - 1 = -10`, which leaves 1. Only the first digit gets a usable new value, 2.

## Understand The Problem

- A fix writes a different digit, not the same one.
- The first digit may not become `0`.
- The code is too long to be stored as a number.

> **Note:** `a ≡ b (mod 11)` means `a` and `b` leave the same remainder when divided by 11. Here `10 ≡ -1`, so the powers of 10 go `1, -1, 1, -1, ...`.

## Coming Up With The Solution

### Example 1: a three digit code

Take 829. The sum is `9 - 2 + 8 = 15`, so `R = 4`. The first digit 8 has sign `+`, so it must become `8 - 4 = 4`: 429 is `11 × 39`. The middle 2 has sign `-`, so it becomes 6: 869 is `11 × 79`. The last 9 becomes 5: 825 is `11 × 75`.

**Why this example?** All three positions work, and the middle one shows what the minus sign does.

### Brute force

Try ten digits at each place and divide the whole number each time. For `10^5` digits this is far too slow.

### Optimal

A digit `d` at place `p` from the right is worth `d · 10^p`, which is `d · (-1)^p` mod 11. So the code is congruent to the alternating sum `R`. Changing `d` to `e` at sign `s` changes it by `s(e - d)`. We need `R + s(e - d) ≡ 0`. As `s` is 1 or -1, `e ≡ d - sR`. Exactly one value in 0 to 10 fits. It counts when it is at most 9, differs from `d`, and is not a leading zero.

## Writing The Solution

Read the input, call `waysToFix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-scorebook-one-digit-fix-run]]

The time complexity is O(L) and the extra space is O(1).

Common mistake: keeping a negative remainder, or counting the value 10.

**For 11, add the digits with alternating signs from the right.**
