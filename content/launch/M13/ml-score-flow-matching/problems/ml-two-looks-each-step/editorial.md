## Problem

**Bring a batch of noisy photos down the same noise levels in three ways and count the network calls of each.**

```text
Input                  Output
1                      0.537667
1 1 2                  0.275243
2.0000 1.0000 0.0000   0.329190
1.0000                 2 2 3
0.5000
0.0000
0.0000
0.4000
-1.0000
```

The shaken walk goes to 1 - 1.5 · 0.462117 + 0.4 · 1.732051, then takes one clean step; both calm walks first move by 0.462117.

## Understand The Problem

- The levels fall, so a calm step has a negative length.
- Only the landing on level 0 drops the noise and the second look.
- A call works on the whole batch and counts once.

> **Note:** On the landing step all three rules are the same: subtract the level times the predicted noise.

## Coming Up With The Solution

### Example 1: one value, levels 2 and 1

Say the network answers 0.6 at the start and 0.2 at the trial point. From 5, one look gives 4.4. Two looks give 5 - 0.4 = 4.6. The shaken walk goes to 5 - 1.5 · 0.6 = 4.1 before its noise.

**Why this example?** The three numbers show the three rules side by side.

### Brute force

Move each photo alone, number by number. It is right, but Python repeats every small sum itself.

### Optimal

Put the score into the calm equation: the two levels cancel and the slope is the predicted noise. In the shaken walk only one cancels, so the pull is the change of the squared level divided by the level. Keep the first slope of the two-look step, look at the trial point with the next level, and step from the old point with the average.

## Writing The Solution

Read the input, call `three_walks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n d^2) and the extra space is O(n d).

Common mistake: Using the calm slope in the shaken walk. Without the double pull the added noise is never removed.

**Shaking needs a stronger pull; a second look buys a straighter road.**
