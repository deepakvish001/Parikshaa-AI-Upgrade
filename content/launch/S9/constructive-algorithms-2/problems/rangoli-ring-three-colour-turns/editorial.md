## Problem

**Paint the empty petals of a ring so that forward minus backward steps is exactly d.**

```text
Input    Output
6 0      RYGYGY
R..Y..
```

The colours `RYGYGY` keep both fixed petals. Its six steps are three forward and three backward, so the score is 0.

## Understand The Problem

- A step is forward or backward, never flat, because touching petals differ.
- The score counts all `n` touching pairs, also the pair of petal `n` and petal `1`.
- A string that is already full is only checked.

> **Note:** Two fixed petals that touch and have the same colour make the answer `-1`.

## Coming Up With The Solution

### Example 1: one stretch of five steps

A stretch goes from `R` to `Y` in 5 steps. The sum must be odd, and leave the same remainder as 1 when divided by 3. From -5 to 5 the only such sums are -5 and 1. They are 6 apart.

**Why this example?** It shows that not every sum is possible, even one of the right parity.

### Brute force

Try every colour for every empty petal. That is up to 3 to the power 100000 strings.

### Optimal

Write a step as `+1` or `-1`. Cut the ring at the fixed petals. A stretch of `L` steps may take exactly the sums from `-L` to `L` that have the parity of `L` and match the colour change mod 3. These form a ladder with rungs 6 apart. Start every stretch at its lowest rung. The missing amount `d - total` must be non-negative, a multiple of 6 and no more than the free height. Raise stretches one by one. Inside a stretch, put all forward steps first. With no fixed petal, paint petal 1 yourself, since turning all colours does not change the score.

## Writing The Solution

Read the input, call `paintRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-ring-three-colour-turn-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: giving each stretch the sum nearest to the need, without keeping what later stretches are forced to use.

**When choices are independent ladders with the same rung gap, the total is also a ladder, so fill from the bottom.**
