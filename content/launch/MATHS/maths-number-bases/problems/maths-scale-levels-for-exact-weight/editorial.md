## Problem

**Find the fewest levels that show `p/q` kilograms exactly, or `-1`.**

```text
Input     Output
1         4
7 80 10
```

The fraction `7/80` is already in lowest terms. The gcd of 80 and 10 is 10, which leaves 8. Then the gcd is 2 three times: 4, 2, 1. That is four levels.

## Understand The Problem

- `b` is into how many parts each level cuts.
- `n` levels can show fractions whose bottom number divides `b` multiplied `n` times.
- The answer `-1` means the weight can never be shown exactly.

> **Note:** In base `b`, the number of levels is the number of digits after the point.

## Coming Up With The Solution

### Example 1: base 6 and a bottom number 24

Take `5/24` with `b = 6`. The gcd of 24 and 6 is 6, leaving 4. The gcd of 4 and 6 is 2, leaving 2. Once more gives 2, leaving 1. So three levels: `6 × 6 × 6 = 216`, and `216 / 24 = 9`, a whole number.

**Why this example?** Here 6 has both primes of 24, but one level is not enough, because 2 appears three times.

### Brute force

Try 0, 1, 2 and so on, and check whether `p` times `b` multiplied `n` times is divisible by `q`. Sixty tries are enough, but the numbers grow to hundreds of digits.

### Optimal

Cancel the gcd of `p` and `q`. Then `p/q = m / b^n` exactly when `q` divides `b^n`, because `p` and `q` share nothing. One level can remove from `q` only what it shares with `b`, that is `g = gcd(q, b)`. Remove it, count one, and repeat. After `n` rounds the part removed is `gcd(q, b^n)`, the most that `n` levels can remove, so the count is the smallest possible. If `g` is 1 while `q` is still above 1, then `q` has a prime that `b` does not have, and no level helps. Each round at least halves `q`, so there are at most 50 rounds.

## Writing The Solution

Read the input, call `levelsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-scale-levels-for-exact-w-run]]

The time complexity is O(log² q) per parcel and the extra space is O(1).

Common mistake: skipping the first cancelling. Then `3/6` in base 2 looks impossible, though it is one half.

**A fraction ends in base b only when every prime of its reduced bottom number divides b.**
