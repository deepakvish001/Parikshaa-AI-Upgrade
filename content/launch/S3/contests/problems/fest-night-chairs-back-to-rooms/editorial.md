## Problem

**Find the fewest carrying minutes that give every room its old number of chairs.**

```text
Input     Output
4         5
101 305
102 201
203 104
305 202
```

After adding up all moves, three rooms have 1 chair too many and three miss 1. Two trips stay on a floor and one crosses.

## Understand The Problem

- A move lowers the count of `from[i]` and raises that of `to[i]`.
- The floor of room `x` is `x / 100` rounded down.
- A same-floor trip costs 1, any other trip 3.

> **Note:** Carrying one chair through a middle room is never cheaper than carrying it straight.

## Coming Up With The Solution

### Example 1: a chain across floors

Moves 210 to 215 and 215 to 310 leave 210 short of 1 and 310 with 1 extra; 215 is as before. The one trip from 310 to 210 crosses floors, so it costs 3, not 1 + 3.

**Why this example?** A middle room cancels out, and the floors of the two ends decide the price.

### Brute force

Try every pairing of extra and missing chairs. With thousands of chairs the number of pairings is far too big.

### Optimal

Keep for each room the number of chairs it got minus the number it gave. A positive value is extra, a negative one missing. Each extra chair needs exactly one trip. A floor with P extra and N missing can do min(P, N) trips inside itself for 1 minute each, and no floor can do more. So the answer is 3 · (all extra chairs) − 2 · (the sum of these minimums).

## Writing The Solution

Read the input, call `carryMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-night-chairs-back-to-room-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: carrying every chair back along the way it came.

**With identical items, only the net change of each place matters.**
