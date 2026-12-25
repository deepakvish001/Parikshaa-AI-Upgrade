## Problem

**Find the smallest t ≥ 1 with a^t ≡ b^t (mod m), or -1.**

```text
Input   Output
2       3
7 3 5   2
8 2 6
```

Modulo 7 the powers of 3 are 3, 2, 6 and of 5 are 5, 4, 6, so tick 3. Modulo 8 the powers of 2 are 2, 4 and of 6 are 6, 4, so tick 2.

## Understand The Problem

- Both hands start at `1 mod m`, but tick 0 does not count.
- `a` and `b` may share primes with `m`.
- Too many ticks to walk when `m` is `10^12`.

> **Note:** Every exponent in the factorization of m is below 40.

## Coming Up With The Solution

### Example 1: m = 7, a = 2, b = 4

The ratio 2 · 4^-1 is 4, and the order of 4 modulo 7 is 3. So the first meeting is at tick 3: 2^3 = 1 and 4^3 = 1 modulo 7.

**Why this example?** Here m is prime, so only the order matters.

### Brute force

Jump tick by tick until the marks agree or m + 50 ticks pass.

### Optimal

Check ticks 1 to 45 directly. For later ticks look at each prime power of m. If the prime divides both a and b, both powers are 0 modulo it, because t is past its exponent. If it divides exactly one, the two can never agree. On the rest M both are invertible, and a^t ≡ b^t means (a·b^-1)^t ≡ 1, so t is a multiple of the order. Answer the smallest such multiple above 45.

## Writing The Solution

Read the input, call `firstMeet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-temple-hands-first-meet-run]]

The time complexity is O(sqrt(m) + 45) for each pair and the extra space is O(log m).

Common mistake: printing -1 as soon as a shared prime appears, or forgetting that the hands may meet before that prime has died out.

**Small ticks by hand, large ticks by order.**
