## Problem

**Turn as few arrows of a tree as possible so that no directed walk has more than k edges.**

```text
Input   Output
5 1     1
1 2
2 3
3 4
3 5
```

With k = 1 no hall may have both an arriving and a leaving arrow. One repaint is enough, and zero is not, because the walk 1, 2, 3 exists.

## Understand The Problem

- The corridors form a tree, so there are no loops.
- Only the direction of arrows can change.
- A walk follows arrows, so it can go through many halls only if the arrows line up.

> **Note:** Checking walks directly is hard, because a walk can pass through many parts of the tree.

## Coming Up With The Solution

### Example 1: the level idea

In the line 1 to 2 to 3 to 4 with k = 2, choose levels 0, 1, 2, 1. The first two arrows go up, so they stay. The third goes from level 2 to level 1, so it is repainted. Now the longest walk goes 1, 2, 3 with 2 corridors.

**Why this example?** It shows that the number of repaints is just the number of arrows that point from a higher level to a lower one.

### Brute force

Try all 2^(n-1) sets of arrows and measure the longest walk each time. This works only for tiny trees.

### Optimal

If every walk has at most k corridors, give each hall the length of the longest walk ending there: a number from 0 to k that rises along every arrow. In the other direction, if halls have levels 0..k and every arrow rises, no walk can be longer than k. So choose levels with neighbours different, and pay 1 for each arrow that points down. On the tree, `cost[u][x]` is the fewest repaints below u when its level is x. For a child, take the minimum over levels above x and over levels below x, adding 1 to the side where the arrow points the wrong way.

## Writing The Solution

Read the input, call `fewestTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-block-corridor-signs-shor-run]]

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: repainting greedily only when a walk gets too long, or trying every pair of levels, which costs n·k².

**A limit on path length in a directed graph is the same as levels that rise along every edge.**
