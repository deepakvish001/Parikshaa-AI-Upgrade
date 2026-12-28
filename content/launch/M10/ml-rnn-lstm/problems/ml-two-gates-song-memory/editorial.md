## Problem

**Run the gated cell over every song line, and return its last state and how open the update gate was on average.**

```text
Input     Output
1         0.842676 0.500000
1 1 1 1
1.0
0.8
0.0
0.0
1.0
0.0
0.0
1.0
0.0
0.0
0.0
```

Both gates are half open, so the answer lies in the middle between the old 0.8 and the candidate 0.885352.

## Understand The Problem

- The weights are stacked as update, reset, candidate.
- Both gates look at the old state before the reset gate touches it.
- The mean runs over time and over the `k` places.

> **Note:** When the update gate stays near 0, the state is copied from step to step. This is how one strong word survives many weak ones.

## Coming Up With The Solution

### Example 1: a gate that is nearly shut

Let the old state be 0.9, the candidate -0.5 and the update gate 0.1. The new state is 0.9 times 0.9 plus 0.1 times -0.5, that is 0.81 - 0.05 = 0.76. With the other convention it would be 0.09 - 0.45 = -0.36.

**Why this example?** One small gate value makes the two conventions give opposite moods, so a mix-up is easy to see.

### Brute force

Follow each line alone and compute each number in loops. Right, but far too slow in Python for 400 lines with 40 numbers.

### Optimal

Loop over time only. For all lines together, make both gates, multiply the old state by the reset gate, make the candidate, and blend. Add up the row means of the update gate and divide by `T`. Limit the sigmoid's input, because `exp` of 1000 is infinity.

## Writing The Solution

Read the input, call `song_memory`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n T k (d + k)) and the extra space is O(n k).

Common mistake: Applying the reset gate after the product with `U`. It then scales the mixed numbers and not the memories themselves.

**Reset decides what the candidate may see; update decides what is kept.**
