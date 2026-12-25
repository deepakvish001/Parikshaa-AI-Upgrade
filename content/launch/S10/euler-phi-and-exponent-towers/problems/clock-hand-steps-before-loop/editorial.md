## Problem

**Add up, over all clocks, the number of marks the hand visits only once.**

```text
Input    Output
3        4
6 10 1   6
         0
```

For m = 6 only clocks 1 and 5 return straight to mark 1. The other four clocks leave mark 1 and never come back, one once-only mark each.

## Understand The Problem

- Clock `a` shows `a^0, a^1, a^2, ...` modulo `m`.
- A sequence like this always ends in a loop.
- The answer sums one number over all `a` from 0 to m - 1.

> **Note:** m is up to 10^12, so the clocks cannot be visited one by one. Count clocks in groups.

## Coming Up With The Solution

### Example 1: m = 12, which is 4 times 3

For 2^2, clock a has lead-in 0 if a is odd, 1 if a is a multiple of 4, and 2 if a is 2 more than a multiple of 4. For 3, lead-in is 1 only for multiples of 3. The lead-in of a clock is the larger of the two.

**Why this example?** A repeated prime gives lead-ins longer than 1, the case a quick guess forgets.

### Brute force

Run every clock until a mark repeats. This takes about m² steps.

### Optimal

Handle one prime power `p^e` of `m`. If `p` does not divide `a`, its powers loop from the start. If `a` has `p` exactly `v` times, `a^t` becomes 0 once `t · v ≥ e`, so the lead-in is `ceil(e / v)`. The lead-in is at most `t` when `p` divides `a` not at all, or at least `ceil(e / t)` times. That gives `phi(p^e) + p^(e - ceil(e/t))` residues. By the Chinese remainder theorem multiply over the primes. The total is the sum over `t = 0, 1, 2, ...` of `m` minus this count. It stops after at most 40 rounds.

## Writing The Solution

Read the input, call `leadTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clock-hand-steps-before-loop-run]]

The time complexity is O(q · (√m + P · 40)), P is the number of different primes and the extra space is O(P).

Common mistake: rounding `e / t` down.

**To sum a number over many items, count for each t how many items exceed t.**
