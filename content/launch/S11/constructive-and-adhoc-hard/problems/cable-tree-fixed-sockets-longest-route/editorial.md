## Problem

**Build a tree in which lighthouse `i` has exactly `d_i` cables and the longest path has exactly `D` cables.**

```text
Input           Output
7 4             YES
1 3 1 2 1 3 1   6 2
                2 4
                6 1
                6 3
                4 5
                2 7
```

The degrees add up to 12, which is `2·7 − 2`. Lighthouses 2, 4 and 6 are the only ones with more than one socket, so a path of 4 cables must pass through all three.

## Understand The Problem

- A tree has `n − 1` cables, so the sockets must total `2n − 2`.
- Only lighthouses with two or more sockets can be inside a path.
- So `D` can be at most the number of those lighthouses plus one.

> **Note:** Every `D` between the smallest possible value and that largest one works, but small values need a careful shape.

## Coming Up With The Solution

### Example 1: two hubs and short arms

Take degrees 3, 3, 2, 1, 1, 1, 1 and `D = 3`. The path uses two inner lighthouses, the two hubs. The third inner one, with two sockets, must hang below a hub, but a hub of a path of 3 cables has no depth left for it. With `D = 4` all three inner lighthouses lie on the path, so it works.

**Why this example?** The same degrees change from impossible to possible when `D` grows by one.

### Brute force

Try every tree with these degrees through its code word and measure the longest path. The number of trees grows factorially.

### Optimal

Fix a path of `D` cables; its two ends are leaves. A lighthouse hanging below path position `p` may go at most `min(p, D − p)` deep, or a longer path would appear. So the middle offers the most room. Give the path the `D − 1` largest degrees, largest in the middle. Then take the other inner lighthouses from large to small and attach each to the free socket with the most depth left; its own sockets have one less. If only sockets with no depth remain, answer `NO`. Big degrees placed high create many high sockets, so no other order can fit more. Leaves fill every socket that is left.

## Writing The Solution

Read the input, call `cableTree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-tree-fixed-sockets-longe-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: building the path from any inner lighthouses and hoping the rest will fit.

**Put the branching where there is the most room to branch.**
