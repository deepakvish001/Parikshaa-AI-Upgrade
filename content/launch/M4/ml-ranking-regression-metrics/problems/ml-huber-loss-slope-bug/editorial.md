## Problem

**Repair a loss that jumps at the limit and a slope that points the wrong way for guesses that are far too low.**

```text
Input             Output
1                 1.031250 0.125000
4 2               2.156250 0.875000
3.0 5.0 2.5 9.0
2.5 6.0 2.5 5.0
1.0 5.0
```

With delta 1 the miss of 4 costs 3.5. The broken program says 4, so its first mean is 1.15625 and not 1.03125. With delta 5 no miss is beyond the limit, and that line was right all along.

## Understand The Problem

- The mean is taken over the trips, one value for each limit.
- The two parts must agree at a miss of exactly delta.
- The slope is about the guess, so a guess that is too low has a negative slope.

> **Note:** A quick test for any slope: move the guess by a tiny amount and see how much the loss really changes.

## Coming Up With The Solution

### Example 1: one late cab

Take delta 2. At a miss of 2 the square part gives 2. The straight part must give the same: 2 · (2 - 1) = 2. The broken one gives 2 · 2 = 4, a jump of 2. For a miss of -5 the loss is 2 · (5 - 1) = 8 and the slope is -2, not 2.

**Why this example?** It shows both faults with one limit.

### Brute force

Go trip by trip with three cases: far below, near, far above. With 30,000 trips and 10 limits that is 300,000 rounds of Python for each check.

### Optimal

Keep the table of limits against misses. Beyond the limit take off half of delta squared, which closes the jump. The straight arms rise with steepness delta on the right and fall with it on the left, so multiply delta by the sign of the miss.

## Writing The Solution

Read the input, call `gentle_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · c) and the extra space is O(n · c).

Common mistake: Repairing only the jump that can be seen. The loss then looks right, but training still runs the wrong way for guesses that are far too low.

**Check a loss at its joints, and its slope on both sides of zero.**
