## Problem

**Count the first moves that make you the winner, and name the lowest one.**

```text
Input         Output
6 2           2 3 2
4 1 3 5 2 7
```

With `k = 2`, steps 2 and 3 form an odd band and hold 3 and 5 sacks. Their XOR is 6. Two moves bring it to zero, and the lower one takes 2 sacks from step 3 down to step 1.

## Understand The Problem

- `a[i]` is the pile on step `i`, and a move shifts part of it `k` steps down.
- Steps below `k` never give sacks away.
- A winning move leaves the other player in a losing position.

> **Note:** The moved sacks join the pile below, so the piles are not independent.

## Coming Up With The Solution

### Example 1: one pile high on the stairs

Take `n = 5`, `k = 2` and only 6 sacks on step 4. Step 4 is in band 2, so the XOR of odd bands is 0 and you lose: whatever you carry to step 2, the other player carries the same sacks on to step 0.

**Why this example?** It shows why even bands do not count: every move out of them can be answered.

### Brute force

Search the whole game tree. It only works for a handful of sacks.

### Optimal

Group the steps into bands `i // k`. Sacks in even bands are harmless, because a player who moves them into an odd band can be answered by moving the same number on. The odd-band piles behave like Nim: the XOR `x` of them is zero exactly in a losing position. From an odd-band step you must leave `a[i] XOR x`, which works if it is smaller than `a[i]`. From an even-band step you must raise `a[i-k]` to `a[i-k] XOR x`, which works if the rise is positive and at most `a[i]`.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sacks-down-godown-stairs-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting only the moves out of odd bands, or copying the one-step rule with odd step numbers.

**In a staircase game, only the piles an odd number of jumps from the floor matter.**
