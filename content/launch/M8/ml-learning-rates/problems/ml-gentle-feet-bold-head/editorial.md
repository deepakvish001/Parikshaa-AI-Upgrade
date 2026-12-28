## Problem

**Run several training steps in which every layer has a rate by its place and a trust by its own lengths.**

```text
Input                 Output
1                     4.000000000 9.000000000 3.200000000
2 1 0.4 0.5 0 0.9 2   0.400000000 0.600000000 0.400000000
2 1 2
3 4
-3 -4
1 2
0 0
0 1
```

Layer 0 has half the base rate and trust one half, so it moves by a tenth of its push. Layer 1 has zero weights, uses trust 1 and moves by 0.4 of its push.

## Understand The Problem

- `fade` is applied once for every layer that comes after.
- A length is taken over the whole array, whatever its shape.
- Push, lengths and velocity all use the weights from before the step.

> **Note:** When the trust is not cut by `cap`, the push has no effect on the length of the move: it is rate times the length of the weights. The push only gives the direction.

## Coming Up With The Solution

### Example 1: one layer of two weights

Weights [6, 8], push [0, 40], rate 0.1, cap 1. The lengths are 10 and 40, the trust 0.25. The move is 0.1 · 0.25 · [0, 40] = [0, 1]. A plain step would be [0, 4]. The move has length 1, a tenth of the weights.

**Why this example?** The numbers show the move as a fixed share of the weights.

### Brute force

Do each step entry by entry in Python lists. With 40,000 weights and 1000 steps that is 40 million entries, each touched several times.

### Optimal

Layers do not depend on each other, so finish one after another. Compute its rate once. In each step form the push, take the two lengths with a sum over all axes, choose the trust, and make new arrays for the velocity and the weights. The work is the same, but NumPy does it inside whole arrays.

## Writing The Solution

Read the input, call `tune_layers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · weights) and the extra space is O(weights).

Common mistake: Leaving out the rule for zeros. The new last layer often starts at 0, its trust would be 0, and the one layer that should learn most never moves.

**The place gives the rate, the lengths give the trust, and zero needs a rule.**
