## Problem

**Find the fewest moves that bring n laddoos down to 1.**

```text
Input   Output
10      3
```

From 10 the best path is 10, 9, 3, 1. Eating one laddoo first opens two big cuts, so 3 moves are enough.

## Understand The Problem

- Halving is allowed only for an even count.
- The third move is allowed only when the count divides by 3.
- With n = 1 the answer is 0.

> **Note:** Choosing the biggest cut looks clever but is wrong. A table tries all moves and keeps the best.

## Coming Up With The Solution

### Example 1: seven laddoos

The answers for 1 to 6 are 0, 1, 1, 2, 3, 2. For 7 the only move is to eat one, so it is 1 + 2 = 3.

**Why this example?** A count with one choice still needs the earlier answers.

### Brute force

Try all moves from every count without saving anything. The same counts are solved again and again, and the time explodes long before a million.

### Optimal

Every move goes to a smaller count. So fill `moves[x]` for x from 2 to n. Look at x - 1, and at x/2 and x/3 when they are allowed. Take the smallest of these and add 1. Each count costs at most three looks.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:laddoo-box-fewest-moves-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: always taking the third when it fits.

**When a greedy choice can fail, keep the best answer for every smaller number.**
