## Problem

**Send `K` friends a round into one tree, keep them apart with marks, and then book the real results.**

```text
Input        Output
1            1 1
3 1 3 1 1    -1.000000 0.800000
2 0 0        1
1 0.7 0.3
0.4 1 -0.8
```

The first two friends split over the two moves. The third finds a mark on both and lands where the first one stands, so one walk is in vain.

## Understand The Problem

- `value[u]` speaks for the player to move at `u`, and the one who chose the move to `u` is the other player.
- Marks also raise the sum under the root in the score.
- A walk in vain leaves marks but no visit.

> **Note:** One friend at a time would always use the newest results. Working together is faster for the teacher but looks at the tree a little blindly.

## Coming Up With The Solution

### Example 1: marks at the second depth

Move A has the replies X and Y, both unvisited with prior 0.5, c is 1 and L is 1. The first friend goes A, X. If the mark changed its sign, X would have the mean +1 for the second friend, and he would follow. As a loss it has -1, and he takes Y.

**Why this example?** It shows the mistake that hides in trees with one level and ruins deeper ones.

### Brute force

Count visits, results and marks from the list of all walks for each score. With 6,000 walks each score would read thousands of paths.

### Optimal

Three arrays hold real visits, real results and marks. A score reads visits plus `L` times the marks and results minus `L` times the marks, at every depth. After the round the marks are set to 0 and each value goes home with its sign changing at every move.

## Writing The Solution

Read the input, call `read_ahead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds K depth) times the moves of a position and the extra space is O(n).

Common mistake: Treating a mark like a result. A result belongs to one player and is bad for the other; a mark is a warning to anyone who chooses.

**Results change sides on the way home, warnings do not.**
