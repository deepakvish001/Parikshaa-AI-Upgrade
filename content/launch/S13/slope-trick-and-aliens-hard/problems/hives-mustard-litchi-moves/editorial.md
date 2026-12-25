## Problem

**For every `k`, find the best income when the hives change places exactly `k` times.**

```text
Input       Output
5           31 36 34 31 28
4 9 7 5 6
2 1 3 7 9
```

One move after week 3 brings 36. Every further move forces a worse week somewhere, down to 28 for four moves.

## Understand The Problem

- The first place is free and is no move.
- Exactly `k` moves means that bad moves may be forced.
- The answers are not one smooth hill in `k`.

> **Note:** With the first and last place fixed, all possible `k` are even or all are odd.

## Coming Up With The Solution

### Example 1: one good week in the middle

Mustard brings 9, 0, 9 and litchi 0, 9, 0. No move brings 18. One move brings at best 18: mustard, litchi, litchi. Two moves bring 27. The gains are 0 and then 9, so they grow.

**Why this example?** One fee per move can never find the answer for one move here.

### Brute force

A table over weeks and moves takes about 3.6 · 10^9 steps for 60000 weeks.

### Optimal

Fix the first and the last place. Each pair of moves adds one more block at the other place, and the gains of such blocks only fall. So each of the four lists is concave. Cut the season in two halves and solve each. For fixed places at the cut, the best way to share the moves is to merge the gains of both lists from large to small. A change at the cut is a move, and with the end places it can complete an extra pair: then the list shifts by one. Take the larger value at every index.

## Writing The Solution

Read the input, call `allMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hives-mustard-litchi-moves-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: searching one fee for all `k`. It skips every `k` that lies below the line between its neighbours.

**When a function is not concave, look for the hidden classes in which it is.**
