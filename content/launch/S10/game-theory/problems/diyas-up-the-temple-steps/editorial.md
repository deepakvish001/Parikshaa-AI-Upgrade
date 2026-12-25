## Problem

**Count the moves that leave the other devotee without a win.**

```text
Input         Output
6 2           1
1 2 3 4 2
5 1 6 4 2 1
```

Depths 2 and 3 give stones 3, 4 and 6 one jump, and one move brings their XOR to 0.

## Understand The Problem

- A diya moves exactly `d` steps at a time.
- Stones of depth below `d` cannot send diyas.
- Moves differ by stone or by number of diyas.

> **Note:** A diya on depth h still has floor(h / d) jumps in it.

## Coming Up With The Solution

### Example 1: a single path

Take d = 1 and a path of three stones with 0, 1 and 6 diyas. Only stone 2 has an odd number of jumps, so X = 1. Stone 2 can drop its 1 diya. Stone 3 can also send diyas up: stone 2 must become 0, but it can only grow, so no. So there is 1 move.

**Why this example?** It shows that an even stone changes X by adding to an odd one.

### Brute force

Search every position. The number of positions grows exponentially with the diyas, so it works only for tiny trees.

### Optimal

This is Nim in disguise. Let jumps be floor(depth / d). Diyas with an even number of jumps do not matter, because every move of them can be answered by moving the same diyas again. So the XOR X of the odd stones decides, and X = 0 means no winning move. From an odd stone the new count must be a XOR X, smaller than a. From an even stone with depth at least d, the ancestor u must grow from a[u] to a[u] XOR X, so need = that minus a[u], with 0 < need ≤ a[v]. Keep the current path in an array during a depth first walk to find u at once.

## Writing The Solution

Read the input, call `countWinningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diyas-up-the-temple-steps-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting only moves from odd stones.

**In a staircase game, moves from the ignored steps still matter.**
