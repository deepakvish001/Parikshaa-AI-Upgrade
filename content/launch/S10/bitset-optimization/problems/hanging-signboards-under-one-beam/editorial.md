## Problem

**Find the heaviest load of at most c in which every board's parent is also up.**

```text
Input   Output
4 10    10
0 4
1 3
1 5
0 6
```

Boards 1 and 4 hang directly on the beam and weigh 4 + 6 = 10, which is exactly c.

## Understand The Problem

- Leaving a board out leaves out everything below it.
- Boards on the same hook are chosen independently.
- Nothing hung is a valid load of 0.

> **Note:** In preorder, the part hanging below a board is a block right after it.

## Coming Up With The Solution

### Example 1: a small fork

Take board 1 of weight 2 with boards 2 and 3 of weights 3 and 4 under it, and c = 8. In preorder 1, 2, 3 the totals are 0, 2, 5, 6 and 9. The answer is 6.

**Why this example?** Both children are combined without ever merging two sets of totals.

### Brute force

Try all sets of boards. Merging the totals of children pair by pair is also far too slow for c of 500000.

### Optimal

Write the boards in preorder and keep a bitset of totals before every position. At a board, shift the bitset by its weight and OR it into the next position: the board is taken. OR the unshifted bitset into the position after its subtree: the board is left out. The bitset after the last position holds every legal total.

## Writing The Solution

Read the input, call `heaviestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hanging-signboards-under-one-b-run]]

The time complexity is O(n · c / 64) and the extra space is O(n · c / 64) at most.

Common mistake: treating the input numbering as preorder. A parent with a smaller number is not enough.

**A parent rule turns into a jump over the subtree in preorder.**
