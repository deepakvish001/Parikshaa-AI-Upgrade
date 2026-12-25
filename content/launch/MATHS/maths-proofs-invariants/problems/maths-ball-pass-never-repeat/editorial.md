## Problem

**Count the starting stalls that let the first captain win, and name the smallest.**

```text
Input   Output
6       2 1
1 2
1 3
1 4
4 5
4 6
```

Stalls 1 and 4 each touch an end stall. A carries the ball there and B is stuck. All four end stalls lose, so the answer is 2 stalls, the smallest being 1.

## Understand The Problem

- A stall that has held the ball can never take it again.
- The paths form a tree, so the ball can never come back by another way.
- With one stall A cannot move, and the answer is `0 0`.

> **Note:** Who wins depends only on where the ball is and which path it came by.

## Coming Up With The Solution

### Example 1: a line of four

Take the line 1-2-3-4. From 1 there is one way, and it has three moves, so A makes the last one. From 2, A goes to 1, and B cannot move. Stalls 3 and 4 are mirror images. All four starts win.

**Why this example?** An end stall wins here, although from stall 1's own side there is nothing below it in one direction. Judging by one fixed root can miss such cases.

### Brute force

Search the whole game from every stall. One search visits the whole tree, so all starts cost `n` times `n`, a few billion for the largest tree.

### Optimal

A move from `v` to `w` wins exactly when `w` has no winning move to a neighbour other than `v`. Hang the tree from stall 1. From the leaves up, count for every stall its winning moves to children. From the top down, the move to the parent wins when the parent, ignoring this child, has no winning move. Add it. A wins from the stalls with a count above 0. In pairing words: if every largest set of disjoint paths uses the start, A follows the pairs and B always runs out first.

## Writing The Solution

Read the input, call `winningStalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-ball-pass-never-repeat-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: rooting at stall 1 and forgetting that the ball can also move towards the root.

**In a move-to-a-new-place game, think of pairs: whoever can always step to a partner wins.**
