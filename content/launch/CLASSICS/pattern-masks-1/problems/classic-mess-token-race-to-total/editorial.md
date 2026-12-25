## Problem

**Decide whether the first player can force the shared total to reach T with his own pick.**

```text
Input   Output
3 5     YES
```

With tokens 1, 2, 3 and `T` = 5, Farhan opens with 1. Gurdeep cannot reach 5 with 2 or 3, and whatever he takes, the other one takes Farhan to 6.

## Understand The Problem

- `m` is the number of tokens, `T` is the total to reach.
- The answer is `YES` only when Farhan wins against every reply.
- If 1 + 2 + ... + m is below `T`, the answer is `NO`.

> **Note:** A token can be used only once. So this is not the simple remainder game where every number is always available.

## Coming Up With The Solution

### Example 1: five tokens and a total of 9

Take tokens 1 to 5 and `T` = 9. If Farhan opens with 5, Gurdeep takes 4 and reaches 9. So the opening matters: a move is good only if every reply of the other player still leaves you a winning answer.

**Why this example?** It shows that the largest token can be a bad opening, because it brings the total close enough for the other player.

### Brute force

Play every possible game. Each turn tries all free tokens, so with 20 tokens there are about 20! orders, far too many.

### Optimal

The set of used tokens fixes the total and also whose turn it is. So its answer never changes, and you can store it under a mask of 20 bits. For a mask, try each free token `x`: if `x` reaches what is still needed, the mover wins. If the mask after taking `x` is losing for the opponent, the mover also wins. Otherwise the mask is losing. Before the search, check that the sum of all tokens reaches `T`. There are at most 2^20 masks.

## Writing The Solution

Read the input, call `canWin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-token-race-to-tot-run]]

The time complexity is O(2^m · m) and the extra space is O(2^m).

Common mistake: storing the answer by the total alone. Two masks can have the same total but different tokens left, and their answers differ.

**When the state is a set of used things, a bit mask turns a game search into a small table.**
