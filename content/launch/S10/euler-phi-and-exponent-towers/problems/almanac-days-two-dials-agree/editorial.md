## Problem

**Count the days n up to N with a^n ≡ n + c (mod m).**

```text
Input      Output
3 7 0 50   9
```

The powers of 3 modulo 7 are 3, 2, 6, 4, 5, 1 and then repeat. Joining each with n modulo 7 gives 9 days up to 50.

## Understand The Problem

- The bell dial depends on `n` through a repeating pattern that may start late.
- The calendar dial has period `m`.
- `N` is far too large to visit.

> **Note:** The value of `a` may be `0` or a multiple of `m`.

## Coming Up With The Solution

### Example 1: a = 2, m = 4, c = 0

The powers are 2, 0, 0, 0, ... so the repeat starts on day 2 with period 1. Day 1 shows 2 against 1, no match. From day 2 we need n ≡ 0 (mod 4), so days 4, 8 and so on match.

**Why this example?** It has an early value that never returns.

### Brute force

Compare the dials day by day. With N = 10^15 this never ends.

### Optimal

Among a, a^2, ... a value repeats within m + 1 steps; this gives the first repeating day s and the period P. Check the days before s one by one. For each of the P positions the bell value v is fixed, and we need n = first + kP with n ≡ v - c (mod m). That is kP ≡ v - c - first (mod m), solvable only if g = gcd(P, m) divides the right side, and then k is fixed modulo m / g. Count the k up to (N - first) / P.

## Writing The Solution

Read the input, call `agreeingDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:almanac-days-two-dials-agree-run]]

The time complexity is O(m + log m) and the extra space is O(m).

Common mistake: assuming the powers repeat from day 1, which is true only when a and m share no prime.

**A power sequence is a short tail and then a loop; handle each part on its own.**
