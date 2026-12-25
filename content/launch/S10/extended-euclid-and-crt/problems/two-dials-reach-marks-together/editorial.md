## Problem

**Find the smallest tick at which both hands are on the wanted marks.**

```text
Input              Output
1                  38
10 3 0 4 7 2 1 0
```

The first hand is right when `3k` ends in 4 by 10, which is `k = 8, 18, 28, 38`. The second is right when `k = 3, 10, 17, 24, 31, 38`.

## Understand The Problem

- `a` and `b` are the jump sizes; they may be 0.
- `u` and `v` are the wanted marks.
- Tick 0 counts.

> **Note:** The answer can be close to 10^18.

## Coming Up With The Solution

### Example 1: a step that shares a factor

On a dial of 12 marks, jump 8 from mark 1 and ask for mark 9. We need `8k = 8` by 12. The gcd is 4 and it divides 8, so divide: `2k = 2` by 3, so `k = 1` by 3. The hand is right at ticks 1, 4, 7. Asking for mark 2 gives `8k = 1`, which has no answer.

**Why this example?** It shows both outcomes of one dial: a shorter period, or no tick at all.

### Brute force

Move both hands tick by tick. With dials of 10^9 marks this can take 10^18 ticks.

### Optimal

For one dial, solve `a·k ≡ u - s (mod m)`. Let `g = gcd(a, m)`. If `g` does not divide the right side, answer -1. Otherwise `k ≡ r (mod m/g)`, with `r` found by a modular inverse. Do the same for the other dial. Then write `k = r1 + m1·x` and put it into the second condition. With `h = gcd(m1, m2)`, it needs `h` to divide `r2 - r1`, and then one inverse gives the smallest `x`.

## Writing The Solution

Read the input, call `firstTick`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-dials-reach-marks-together-run]]

The time complexity is O(log) per case and the extra space is O(1).

Common mistake: treating the two periods as coprime.

**Reduce each condition to a clean congruence first, then join.**
