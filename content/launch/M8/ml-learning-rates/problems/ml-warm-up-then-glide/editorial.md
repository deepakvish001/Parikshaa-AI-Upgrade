## Problem

**Give the rate at asked steps when it climbs in a line and then sinks along half a cosine wave.**

```text
Input                  Output
1                      0.000000000000 0.450000000000 0.900000000000 0.500000000000 0.100000000000
5 0.9000 0.1000 4 12
0 2 4 8 12
```

The climb takes 4 steps and the way down 8. Step 8 is 4 steps into the way down, so $p$ is 0.5 and the rate is 0.5.

## Understand The Problem

- The way down starts at `warm`, not at step 0.
- Step `last` is the last one, and it gets exactly `floor`.
- After `last` nothing moves any more.

> **Note:** The wave is flat at both ends. The rate stays high for a while, falls fastest in the middle, and settles gently at the floor.

## Coming Up With The Solution

### Example 1: a short run of six steps

Base 1, floor 0, warm 2, last 6. Step 1 gives 0.5. Step 2 gives 1. Step 3 has $p$ 0.25 and the rate 0.854. Step 4 gives 0.5, step 6 gives 0, and step 7 gives 0 again.

**Why this example?** It passes through every part: the climb, the top, the way down, the end and after it.

### Brute force

Take each step alone and choose its part with `if`. That is right, but each step costs a round of Python.

### Optimal

Work out the climb and the way down for the whole array. Hold $p$ between 0 and 1, so every step after `last` gets the end of the wave, the floor. Divide the climb by `warm`, or by 1 when `warm` is 0; that value is never picked. Then choose the climb where the step is before `warm`.

## Writing The Solution

Read the input, call `glide_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Letting $p$ grow past 1. The cosine turns back up, and the rate climbs again just when training should be calm.

**Test a schedule at its ends first: step 0, the top, the last step, and one after it.**
