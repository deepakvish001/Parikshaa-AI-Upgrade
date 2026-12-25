## Problem

**Count over all starts of two pawns how often the first player wins, loses or draws.**

```text
Input   Output
7 10    20 9 20
1 2
1 3
2 3
4 1
4 5
5 4
5 3
6 7
7 6
7 2
```

Spots 1 to 5 have the values 2, 1, 0, 0 and 1. Equal values give 1 + 4 + 4 = 9 lost starts, and different values 16 won ones. Spots 6 and 7 are endless. Only spot 7 has a way out, to value 1, so it wins with a partner on 2 or 5: 4 more starts.

## Understand The Problem

- The two pawns may start on the same spot.
- One move uses one pawn only; the other one waits.
- Nobody can stop an endless game, so it is a draw.

> **Note:** The three counts always add up to `n · n`.

## Coming Up With The Solution

### Example 1: a harmless arrow

Spot A has one arrow, to B. Spot B has arrows to A and to an end spot E. If you move from A to B, I go to E. So A is as lost as E, and has value 0, although A and B form a circle.

**Why this example?** It shows that a spot on a circle can still have a value.

### Brute force

Mark won and lost pairs of spots backwards. There are 400 million pairs for 20000 spots, and each has several moves.

### Optimal

Give out the values level by level. On level `k` a spot must have arrows to all values below `k`. Every other arrow must lead to a spot that itself has an arrow to value `k`: that move can be answered by going back. A backward search with a counter of dangerous arrows finds all such spots. A spot of value `k` needs `k` arrows, so there are at most about `√(2m)` levels. Then count: equal values lose, different values win, two endless spots draw. An endless spot with a partner of value `g` wins only if it has an arrow to value `g`.

## Writing The Solution

Read the input, call `countStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-pawns-on-looping-arrows-run]]

The time complexity is O((n + m) · √m) and the extra space is O(n + m).

Common mistake: calling every pair with an endless spot a draw. The first player may step out to an equal value and win.

**A move that can be taken back does not count.**
