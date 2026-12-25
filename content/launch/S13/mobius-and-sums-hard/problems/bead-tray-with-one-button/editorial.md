## Problem

**Count the patterns of `m` beads in `k` colours, where patterns joined by button presses are the same.**

```text
Input   Output
7 3 2   28
```

Slot 0 stays, and the other six slots form one cycle. A ring of six beads in 2 colours has 14 forms, and slot 0 doubles that to 28.

## Understand The Problem

- The button is a fixed shuffle of the slots, so the slots split into cycles.
- After `R` presses everything is back, where `R` is the order of `g` modulo `m`.
- `R` can be close to `10^9`, and the number of patterns is far larger.

> **Note:** Different cycles can have different lengths, and they all move together.

## Coming Up With The Solution

### Example 1: eight slots, multiplier 3

For `m = 8` and `g = 3`, slots 0 and 4 stay. The pairs (1, 3), (2, 6) and (5, 7) swap. So `R = 2`, and there are 2 cycles of length 1 and 3 of length 2. With `k = 2`, zero presses keep 256 patterns and one press keeps 32. The answer is 288 / 2 = 144.

**Why this example?** Here the slots 1, 3, 5, 7 have an order of 2, not 4.

### Brute force

Press the button on every one of the `k^m` patterns. That fails already for 30 slots.

### Optimal

Average the number of unchanged patterns over `t = 0, ..., R - 1`. The `φ(d)` slots with `m / gcd(x, m) = d` lie on cycles of length `r`, the order of `g` modulo `d`. After `t` presses such a cycle splits into `gcd(r, t)` cycles. As `r` divides `R`, only `e = gcd(t, R)` matters, and `φ(R / e)` values of `t` share it. So loop over the divisors of `R`. Get the orders modulo prime powers from `φ`, dividing out primes, and join them with the lcm.

## Writing The Solution

Read the input, call `countPatterns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-tray-with-one-button-run]]

The time complexity is O(√m + D(m) · D(R)), D counts divisors and the extra space is O(D(m) + D(R)).

Common mistake: taking the order modulo `p²` as `p` times the order modulo `p`. For 7 and 49 with `g = 18` both are 3.

**Turn a shuffle into cycle lengths, then average over the gcd with the full order.**
