## Problem

**For each round find who wins and after how many turns, when every tortoise moves on every turn.**

```text
Input     Output
4 4 3     Asha 1
1 2       Bharat 2
2 3       Bharat 0
3 4
1 4
2 1 3
1 2
3 1 2 4
```

The beds 4, 3, 2, 1 have 0, 1, 2 and 1 turns. Each round takes the smallest value of its beds.

## Understand The Problem

- A turn moves all tortoises, not one.
- One stuck tortoise ends the round.
- The winner hurries and the loser delays.

> **Note:** The paths have no cycle, so every round ends.

## Coming Up With The Solution

### Example 1: a fork

Let bed 1 lead to bed 2 and bed 3, and bed 2 lead to bed 3. Bed 3 has 0 turns. Bed 2 moves to 3 and has 1. Bed 1 can move to bed 3, an even value, so it has 1 turn. With tortoises on 1 and 2 the round lasts 1 turn and Asha wins.

**Why this example?** It shows the winner choosing the short way, not the longer path through bed 2.

### Brute force

Search all positions of all tortoises together, which grows as n to the power k.

### Optimal

Play one tortoise first. A bed with no path has value 0. If some move reaches an even value, the player wins and takes 1 plus the smallest even value. Otherwise every move reaches an odd value, the player loses and takes 1 plus the largest. Compute this in reverse topological order. For many tortoises, the player winning on the tortoise with the smallest value keeps that tortoise on its plan and can end there before any other gets stuck. So the round lasts the minimum value, and an odd number means Asha wins.

## Writing The Solution

Read the input, call `judgeRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-tortoise-must-move-each-run]]

The time complexity is O(n + m + sum of k) and the extra space is O(n + m).

Common mistake: taking the XOR of Grundy values, which answers a different game.

**When all parts move together, the fastest part decides.**
