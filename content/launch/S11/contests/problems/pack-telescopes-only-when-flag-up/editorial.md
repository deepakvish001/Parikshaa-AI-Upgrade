## Problem

**Order the telescopes so that each has its flag up when packed.**

```text
Input     Output
4         1 2 3 4
1 0 1 0
1 2
2 3
3 1
3 4
```

Packing 1, 2, 3 and 4 in turn always takes a telescope whose flag is up at that moment.

## Understand The Problem

- A flag flips once for each neighbour packed earlier.
- There are `n` cables and everything is connected, so there is exactly one loop.
- Any valid order is accepted.

> **Note:** Think about cables, not about the next move.

## Coming Up With The Solution

### Example 1: a triangle

With all three flags up in a triangle, each needs an even number of earlier neighbours: two telescopes need 0 and 2, and one more needs 0 or 2, which cannot be.

**Why this example?** The raised flags must be even in number.

### Brute force

Search all sets of packed telescopes. That is `2^n` sets, hopeless for `n = 60000`.

### Optimal

An order gives each cable a direction, from the earlier end to the later. Telescope `v` is up at its turn when its number of incoming cables has a fixed parity. A leaf has one cable, so its parity fixes the direction; remove it and update the neighbour. When only the loop is left, guess the direction of one cable; each next one follows. If the guess does not close up, the parity is wrong. The other guess reverses every loop cable, so it fails only if every cable runs the same way round. Otherwise a topological order is the answer.

## Writing The Solution

Read the input, call `packOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pack-telescopes-only-when-flag-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: packing whatever is ready now, or forgetting the loop that runs round.

**An order with parity rules is an orientation with no directed loop.**
