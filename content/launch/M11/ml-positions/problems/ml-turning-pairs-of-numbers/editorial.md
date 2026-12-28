## Problem

**Find why the turned vectors break the rule that only the distance counts, and repair the turning.**

```text
Input       Output
2           4.387563
1 1 4 100   4.387563
3
5
1 2 2 1
2 1 1 2
1 1 4 100
13
15
1 2 2 1
2 1 1 2
```

In both cases the key stands 2 seats after the query. A true turn moves both arrows of a pair by the same angle, so the score is 4.387563 both times.

## Understand The Problem

- A pair is two neighbouring columns with one common angle.
- Seat 0 has angle 0, so nothing turns there.
- With one pair there is only one angle, which is why `d = 2` hid the fault.

> **Note:** Turning is also applied only to queries and keys; the values that get mixed are left alone.

## Coming Up With The Solution

### Example 1: two pairs on seat 1

Take 1 0 1 0, base 4, seat 1. The angles are 1 and 0.5. The right turn gives cos 1 = 0.54, sin 1 = 0.84, cos 0.5 = 0.88, sin 0.5 = 0.48. The broken one uses the angles 1, 0.5, 1, 0.5 and gives 0.54, 0.48, 0.54, 0.48. Its first pair has length 0.72, not 1.

**Why this example?** Starting from 1 0, each pair shows its cosine and sine directly.

### Brute force

Write the two formulas for each pair of each vector in plain loops. It is slow, but it is a safe answer to compare a fast version with.

### Optimal

The partner table is right: minus the second number beside the first, and the first beside the second. Only the angles are laid out wrongly. `np.repeat(angles, 2, axis=1)` gives a0 a0 a1 a1, so both columns of each pair turn together.

## Writing The Solution

Read the input, call `turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m·n·d) and the extra space is O((m + n)·d + m·n).

Common mistake: Changing the partners to fit the glued angles. Then column k is paired with column k + d/2. That passes the moving check, but it is another rule and gives other scores.

**Two columns turn as one arrow only if they share the angle.**
