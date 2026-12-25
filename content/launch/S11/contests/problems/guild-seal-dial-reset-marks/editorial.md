## Problem

**Find the number after T nights of a multiply-by-a dial that jumps at marked numbers.**

```text
Input         Output
11 3 1 10 2   6
9 2
10 3
```

In sample 1 the dial reaches mark 9 after two nights, jumps to 2, and later reaches 10.

## Understand The Problem

- A jump costs one night, like a multiplication.
- Without a jump, the dial walks round the set of x times powers of a.
- That set need not contain every number.

> **Note:** T is far too large to follow night by night, even the number of different states can reach `5 · 10^11`.

## Coming Up With The Solution

### Example 1: A small dial

For `p = 5`, `a = 2`, `x = 1` and one mark `4 → 1`, the dial shows 1, 2, 4, 1, so it repeats every 3 nights.

**Why this example?** The jump goes back to the start, which makes a clean cycle.

### Brute force

Following each night costs up to the cycle length, about `k · p` nights.

### Optimal

Take a primitive root `g` and write each number as `g^L`. If `a = g^α`, let `h = gcd(α, p-1)`. Two numbers lie on the same orbit when their `L` agree modulo `h`, and their position on it is `L/h` times the inverse of `α/h`, modulo `(p-1)/h`. Only `2k+2` logs are needed, so use a baby table of size `√(p·k)` and cheap giant steps. Sort the marks of each orbit by position, so the next mark is a binary search. There are only `k+1` landing numbers, so the walk repeats within `k+1` jumps; take `T` modulo the cycle length and finish with one power.

## Writing The Solution

Read the input, call `dialAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:guild-seal-dial-reset-marks-run]]

The time complexity is O(√(p·k) + k log k) and the extra space is O(√(p·k) + k).

Common mistake: Assuming `a` generates everything, or forgetting to wrap round the orbit.

**Logs turn repeated multiplication into distance on a circle.**
