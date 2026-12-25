## Problem

**Count the ways to place signs so that the player who starts wins.**

```text
Input   Output
4 1 2   6
1 1
1 2
```

Six of the 16 ways make a walk with 1 or 3 moves.

## Understand The Problem

- Signs are counted by type, not by their jumps.
- A jump out of the lane is not a move.
- Every lane has the same length and the same types.

> **Note:** Only 5 Grundy numbers are possible, because a sign has at most 4 jumps.

## Coming Up With The Solution

### Example 1: 3 stones, all signs with the jumps 1 and 2

Stone 3 has the number 0. Stone 2 reaches it, so 1. Stone 1 reaches 1 and 0, so 2. Two such lanes give 2 XOR 2 = 0 and Meera loses, though she wins on one lane.

**Why this example?** It shows that won lanes can cancel each other.

### Brute force

One lane alone has up to `6^300` ways.

### Optimal

Fill a lane from its end. The state is the numbers of the next 4 stones, at most 625 states. A sign gives the smallest number that is not reached, and the state shifts. After stone 1, `F[g]` is the number of ways with the number `g`. For `r` lanes we need the XOR of `r` such values. The Walsh-Hadamard transform of size 8 changes this into the power `r` of each entry. The mean of the 8 powers is the number of ways with XOR 0; subtract it from all ways.

## Writing The Solution

Read the input, call `firstWins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orchard-lanes-lantern-game-run]]

The time complexity is O(n · t · 5^4 + log r) and the extra space is O(5^4).

Common mistake: keeping only won or lost for a lane.

**Put the inner DP into the state, then join the equal parts by a transform.**
