## Problem

**Give every box a level from 1 to `k`, keep neighbours within `d`, and make the level costs plus wall costs as small as possible.**

```text
Input     Output
3 2 3 1   7
0 5 9
7 4 6
9 8 0
1 2 2
2 3 1
```

Levels 1, 2 and 3 keep both walls within 1. The boxes cost 0, 4 and 0, and the walls cost 2 and 1.

## Understand The Problem

- `p[i][j]` can be any number, so the best level of a box alone says little.
- A wall costs `w` times the difference, not just `w`.
- Levels are ordered, and that order is what makes the problem solvable.

> **Note:** The walls can form cycles, so a DP over a tree does not work.

## Coming Up With The Solution

### Example 1: two boxes that pull apart

Box 1 costs 0 at level 1 and 9 at level 3. Box 2 is the opposite, and the wall costs 2 a level with a limit of 2. Staying at levels 1 and 3 costs 0 plus 4. Meeting at level 2 costs the two level-2 prices. The cut compares all these at once.

**Why this example?** It shows that the wall cost and the level costs have to be weighed together.

### Brute force

Try all `k^n` settings. With 60 boxes and 20 levels that is far too many.

### Optimal

For every box build a chain of `k` edges from the source to the sink, where edge `j` has capacity `p[i][j]`. A cut takes one edge of each chain, which is the level of the box. Endless edges back along the chain forbid a second cut. For a wall, join the same positions of the two chains with capacity `w` both ways: exactly as many of them are cut as the levels differ. For the limit, add an endless edge from position `l + d` of one box to position `l` of the other, in both directions. The minimum cut, found as a maximum flow with Dinic, is the answer.

## Writing The Solution

Read the input, call `leastTrouble`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:vent-levels-for-neighbouring-b-run]]

The time complexity is O(V² · E) at worst for Dinic, far less in practice, with V = n·k and E = (n + m)·k and the extra space is O((n + m) · k).

Common mistake: changing one box at a time until nothing improves. Two boxes held by a strong wall may only gain by moving together.

**Ordered labels with difference costs become a minimum cut with one chain per item.**
