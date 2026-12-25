## Problem

**Count the primitive roots modulo `m` and find the first one at or after `x`, wrapping around.**

```text
Input   Output
5       2 3
7 1     -1
8 3     2 2
9 6     2 7
10 4    1 1
2 1
```

For `m = 7` the powers of 3 are 3, 2, 6, 4, 5, 1, every locker in use. The powers of 2 are only 2, 4, 1. The full keys are 3 and 5.

## Understand The Problem

- A locker is in use when its number has no common factor with `m`; there are `phi(m)` of them, Euler's totient.
- A full key has order `phi(m)`, its powers repeat only after that many steps.
- `-1` means no key can be full.

> **Note:** `m` is up to 10^9, so no key may be checked by listing its powers.

## Coming Up With The Solution

### Example 1: an even modulus that works

Take `m = 18`. It is twice 9, so keys exist. The lockers in use are 1, 5, 7, 11, 13, 17, six of them. A key is full when `g^2` and `g^3` are not 1, as 6 has the primes 2 and 3. The key 5 passes, and so does 11. There are `phi(6) = 2` of them.

**Why this example?** It shows an even modulus with a key, which a rule made only for primes misses.

### Brute force

List the powers of every key and compare with the set of lockers in use. That is about `m^2` work for one case.

### Optimal

The remainders coprime to `m` form a cyclic group only when `m` is 2, 4, `p^e` or `2p^e` for an odd prime `p`. A cyclic group of size `n` has `phi(n)` generators, so the count is `phi(phi(m))`. The order of a unit `g` divides `n`. If it is smaller than `n`, it divides `n / q` for some prime `q` of `n`, so then `g^(n/q) = 1`. That gives a test with only a few powers. Full keys are frequent, so trying `x`, `x + 1` and so on ends quickly. After `m - 1` go back to 1.

## Writing The Solution

Read the input, call `rotaKey`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hostel-rota-full-circle-run]]

The time complexity is O(t · (√m + k log m)), k is the number of keys tried and the extra space is O(1).

Common mistake: forgetting the common factor check. A number sharing a factor with `m` never has powers equal to 1, so it passes the power test wrongly.

**Order is full exactly when no prime can be taken out of it.**
