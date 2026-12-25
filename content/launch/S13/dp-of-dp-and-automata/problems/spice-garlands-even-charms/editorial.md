## Problem

**Count the rings of n spices, up to turning, on which the charms can be read an even number of times in all.**

```text
Input   Output
5 2 2   2
aab
bb
```

Of the 8 garlands of 5 spices only aaaaa (luck 0) and aaabb (luck 2) have an even luck.

## Understand The Problem

- Turned rings are the same garland, flipped ones are not.
- The luck counts pairs of a place and a charm.
- A charm may be longer than the ring; reading goes round again.

> **Note:** Every ring has n turns, and some turns can leave it unchanged.

## Coming Up With The Solution

### Example 1: a ring that repeats itself

Take n = 2, letters a and b, charm `a`. The rings are aa, ab and bb with luck 2, 1 and 0, so the answer is 2. By turns: turn 0 fixes 4 rings, and 2 of them have even luck. Turn 1 fixes aa and bb. Both are one letter written twice, so both are even. (2 + 2) / 2 = 2.

**Why this example?** The block a has odd luck, but aa has even luck.

### Brute force

Listing k^n rings is impossible, and a full matrix power for each of 480 divisors is also slow.

### Optimal

By Burnside, the answer is the average over turns of the fixed rings with even luck. A fixed ring is a block of d spices written n/d times. Read the block for ever: the state of the charm automaton depends only on the last letters, so it settles into exactly one closed walk of d steps. Weight a step with −1 when it completes an odd number of charms. Then the trace T(d) of the d-th power is even blocks minus odd blocks. If n/d is even, all k^d blocks are good; otherwise (k^d + T(d)) / 2 are. The traces follow the recurrence of the characteristic polynomial, which Newton's identities give from the first traces. So each d costs only a power of x modulo this polynomial.

## Writing The Solution

Read the input, call `evenGarlands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-garlands-even-charms-run]]

The time complexity is O(S^4 + D · S^2 · log n + √n), S ≤ 31 is the number of automaton states, D the number of divisors of n and the extra space is O(S^2 + D).

Common mistake: asking for even luck of the block when the block is repeated an even number of times.

**Words on a ring are closed walks, and closed walks are traces.**
