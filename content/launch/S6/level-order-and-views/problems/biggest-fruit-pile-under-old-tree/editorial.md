## Problem

**Find the position with the most mangoes and that total.**

```text
Input        Output
5            0 9
4 3 6 -1 5
```

The root 4 is at 0. The child 3 is at -1 and 6 is at 1. The fork with 5 is the right child of 3, so it is at 0. The pile at 0 is 9.

## Understand The Problem

- `-1` in the input means no branch.
- A position is not a depth: forks of different heights can share it.
- The answer is a position, which may be negative, and a total.

> **Note:** Read the tie rule carefully. Distance from the trunk is checked before west or east.

## Coming Up With The Solution

### Example 1: a zigzag down one side

Take `3 1 -1 -1 8`. The root 3 is at 0, the child 1 is at -1, and its right child 8 is back at 0. So the pile at 0 has 11 and the pile at -1 has 1. The answer is 0 11.

**Why this example?** It shows two forks far apart in height that fall into one pile.

### Brute force

For every position from far west to far east, walk the whole tree and add the forks that are there. It is simple but quadratic when the tree is one long slant.

### Optimal

Walk the tree once with a queue and carry the position with each fork: left is one less, right is one more. Add the mangoes into a map by position. Then look at every pile and keep the best by total, then by distance from 0, then by the smaller position.

## Writing The Solution

Read the input, call `bestPile`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:biggest-fruit-pile-under-old-t-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the first largest pile found from west to east. A pile nearer the trunk must win the tie.

**Give every node a column number and group by it.**
