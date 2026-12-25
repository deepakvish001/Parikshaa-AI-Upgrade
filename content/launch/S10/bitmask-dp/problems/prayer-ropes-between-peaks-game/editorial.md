## Problem

**Find the first club's coins minus the second's when both play perfectly.**

```text
Input   Output
3 3     -9
2 3 4
1 2
2 3
1 3
```

Whichever rope comes first, two peaks are left one rope short. The second club takes all three peaks, so the margin is -9.

## Understand The Problem

- A peak's coins go to the club that ties its last rope.
- After taking coins the same club ties again.
- The margin is from the first club's side and can be negative.

> **Note:** At most 18 ropes means at most `2^18` sets of tied ropes.

## Coming Up With The Solution

### Example 1: a triangle of ropes

With coins 2, 3 and 4 on a triangle, after any first rope the next club wins a peak with one more rope, and then both other peaks with the last rope. It gets 9 coins.

**Why this example?** The first club must move and cannot avoid opening the triangle.

### Brute force

Try every order of ropes. With 18 ropes there are about 6 · 10^15 orders.

### Optimal

What can still happen depends only on which ropes are tied. Coins already taken do not change later choices. So let `best[mask]` be the margin that the club about to move can still make. Tie a missing rope and get the set `after`. If it finishes peaks, the same club moves again: the score is `gain + best[after]`. If not, the other club moves, and its margin is our loss: `-best[after]`. Take the largest score. The full set is worth 0, and larger masks are computed before smaller ones.

## Writing The Solution

Read the input, call `bestMargin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:prayer-ropes-between-peaks-gam-run]]

The time complexity is O(m · 2^m) and the extra space is O(2^m).

Common mistake: taking every peak as soon as possible. Sometimes a club should leave coins and force the other side to open a longer chain.

**In a score game, keep the margin of whoever moves next; flip the sign only when the turn really passes.**
