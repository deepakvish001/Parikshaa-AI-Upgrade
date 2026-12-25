## Problem

**Count the stretches of trays in which the first player wins when eating the last laddoo loses.**

```text
Input     Output
4         7
1 1 2 1
```

Only the three single days with 1 laddoo are lost, so 10 - 3 = 7.

## Understand The Problem

- Each stretch is its own game with full trays.
- Eating the last laddoo of the stretch loses.
- The count can reach about 5 billion.

> **Note:** This is the reverse of the usual last-move-wins game.

## Coming Up With The Solution

### Example 1: three trays

Take trays 1, 2, 2. The single 1 is lost. Each single 2 is won. `1 2` has XOR 3 and is won. `2 2` has XOR 0 and is lost. `1 2 2` has XOR 1 and a big tray, so it is won. Gauri wins 4 stretches.

**Why this example?** It has a lost stretch of each kind: a lonely 1 and two equal trays.

### Brute force

Search every game position of every stretch with memory. That is hopeless for 100000 trays, and even testing each stretch by its XOR takes about 5 billion steps.

### Optimal

If a stretch has a tray of 2 or more, play it like normal Nim until you face exactly one big tray, then leave an odd number of single trays. So the winner is decided by XOR not equal to 0. A stretch of only 1s is a fixed game: it is won when its length is even, which is exactly when its XOR is 0. First count stretches with non-zero XOR: for each ending day, all starts minus the earlier prefixes equal to the current one. Then fix the stretches of 1s. With a run of c ones ending here, the odd lengths (XOR 1) were counted but are lost, and the even lengths (XOR 0) were left out but are won. The even count minus the odd count is -(c mod 2).

## Writing The Solution

Read the input, call `goodStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calendar-laddoo-last-one-loses-run]]

The time complexity is O(n + A) and the extra space is O(A), A is the largest possible XOR.

Common mistake: applying the plain XOR rule to stretches of 1s.

**Misere Nim differs from Nim only when every heap has one object.**
