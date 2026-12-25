## Problem

**Count the starting numbers from 1 to n of each of the four kinds.**

```text
Input   Output
6       2 1 2 1
2 2 3
1 1
```

With one strike left only Bala can move, and at six Asha wins from either side.

## Understand The Problem

- `A` belongs to Asha and `B` to Bala.
- A strike count larger than what remains cannot be used.
- The answer has four numbers that add up to `n`.

> **Note:** The same s can be good or bad depending on whose turn it is.

## Coming Up With The Solution

### Example 1: one list against another

Take A = {1} and B = {2}. At s = 1 Asha can strike and Bala cannot, so it is asha. At s = 2 Asha strikes 1, leaving 1, where Bala cannot move, so she wins. Bala strikes 2 and wins too. So 2 is first.

**Why this example?** The lists differ, so the two tables differ at once, and one table is not enough.

### Brute force

Recursion that tries every strike and asks about the rest is exponential, and even filling the tables again for every s costs about n squared.

### Optimal

Let winA[s] say that Asha, to move with s left, can force a win. It is true if some allowed a leaves a position where Bala, to move, cannot win. winB[s] is the mirror of it. Both need only smaller values, so fill them together from 1 to n. Then the pair of answers names the kind: both true is first, both false is second, and one true names the player.

## Writing The Solution

Read the input, call `ringOutcomes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-bell-ringers-strike-lists-run]]

The time complexity is O(n · (p + q)) and the extra space is O(n).

Common mistake: using one table for both players, which mixes their lists.

**When the moves depend on who plays, the player is part of the state.**
