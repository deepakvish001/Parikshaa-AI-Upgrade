## Problem

**For each starting village, find the smallest winning first move of the palanquin game.**

```text
Input   Output
5       0 1 0 3 0
1 2
2 3
3 4
4 5
```

On a line of five villages, Asha wins from 2 and 4, where a side has an odd number of roads. From 1, 3 and 5 every way has an even number of moves, so she loses.

## Understand The Problem

- The palanquin never goes back, so on a tree it only moves away from the start.
- A position is fixed by where the palanquin is and where it came from.
- A move wins if it reaches a losing position.

> **Note:** With the start fixed, every position is a village with its parent, so the value of a village is the value of its subtree.

## Coming Up With The Solution

### Example 1: a fork behind a short road

Take village 1 joined to 2, and village 2 joined to 3 and 4. From 1 the only move is to 2, where Bhim can go to the leaf 3 and win, so the answer is 0. From 2 all three neighbours are dead ends, so the answer is 1. From 3 the move to 2 lets Bhim finish, so the answer is 0.

**Why this example?** It shows that one village can be winning from one start and a bad target from another.

### Brute force

Root the tree at every start in turn and solve it from the leaves. That is `n` walks of `n` steps, billions of steps for 50000 villages.

### Optimal

Root at village 1. A village wins, seen from its parent, when it has at least one losing child. Count the losing children of every village from the leaves. Then go from the top down. For a child `c` of `p`, the losing neighbours of `p` other than `c` are `total(p)` minus 1 if `c` itself was losing. If none is left, `p` is a losing position seen from `c`, and `c` gains one winning move. At the end scan the neighbours of each village once.

## Writing The Solution

Read the input, call `firstWinningStep`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:palanquin-game-first-winning-s-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: reusing the value of the parent from the rooted solution. That value may count the very child you stand on.

**To reroot a yes or no rule, keep the count behind the yes, so one child can be removed.**
